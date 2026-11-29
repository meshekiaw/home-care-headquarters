import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { canRead, canUpload, canUseDocuments } from "../../supabase/functions/caregiver-documents/access";
import { nurseCredentialPath } from "./nurseCredentialPath";

const sql = readFileSync(new URL("../../drizzle/migrations/0048_private_form_and_file_access.sql", import.meta.url), "utf8");
const rolePrioritySql = readFileSync(new URL("../../drizzle/migrations/0049_admin_document_role_priority.sql", import.meta.url), "utf8");
const db = new PGlite();
const admin = "11111111-1111-4111-8111-111111111111";
const testUser = "22222222-2222-4222-8222-222222222222";
const nurse = "33333333-3333-4333-8333-333333333333";
const roleless = "44444444-4444-4444-8444-444444444444";
const nurseId = "55555555-5555-4555-8555-555555555555";
const testCaregiver = "66666666-6666-4666-8666-666666666666";
const otherSyntheticFolder = "77777777-7777-4777-8777-777777777777";
const use = async (uid: string, assignedNurse = "") => {
  await db.exec("RESET ROLE");
  await db.query("select set_config('test.uid',$1,false), set_config('test.nurse',$2,false)", [uid, assignedNurse]);
  await db.exec("SET ROLE authenticated");
};
const readFiles = async (bucket: string) => (await db.query<{ name: string }>("select name from storage.objects where bucket_id=$1 order by name", [bucket])).rows.map(r => r.name);
const insertFile = (bucket: string, owner: string, name = `${owner}/new.pdf`) => db.query("insert into storage.objects(bucket_id,name,owner_id) values($1,$2,$3)", [bucket,name,owner]);

beforeAll(async () => {
  await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
    CREATE SCHEMA auth; CREATE SCHEMA storage;
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$ SELECT nullif(current_setting('test.uid',true),'')::uuid $$;
    CREATE TYPE public.app_role AS ENUM ('admin','caregiver','nurse','user');
    CREATE TABLE public.user_roles(user_id uuid, role public.app_role);
    CREATE FUNCTION public.has_role(u uuid,r public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$SELECT exists(select 1 from user_roles where user_id=u and role=r)$$;
    CREATE FUNCTION public.current_nurse_id() RETURNS uuid LANGUAGE sql AS $$ SELECT nullif(current_setting('test.nurse',true),'')::uuid $$;
    CREATE TABLE public.nurse_assessments(assigned_nurse_id uuid,assessment_type text);
    CREATE TABLE public.agency_form_defaults(id uuid default gen_random_uuid(),provider_name text,in_service_program_start_date date);
    CREATE POLICY "Authenticated can read agency form defaults" ON public.agency_form_defaults FOR SELECT TO authenticated USING(true);
    CREATE TABLE public.caregivers(id uuid,auth_user_id uuid);
    CREATE TABLE storage.objects(id uuid default gen_random_uuid(),bucket_id text,name text,owner_id text);
    ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;
    CREATE FUNCTION storage.foldername(path text) RETURNS text[] LANGUAGE sql IMMUTABLE AS $$ SELECT string_to_array(path,'/') $$;
    CREATE POLICY "Old open read" ON storage.objects FOR SELECT TO authenticated USING(true);
    CREATE POLICY caregiver_docs_gateway_only ON storage.objects AS RESTRICTIVE FOR ALL TO anon,authenticated USING(bucket_id<>'caregiver-documents') WITH CHECK(bucket_id<>'caregiver-documents');
    CREATE FUNCTION public.register_caregiver_document(p_actor_id uuid,p_caregiver_id uuid,p_step_id uuid,p_document_id uuid,p_object_path text,p_file_name text,p_mime_type text,p_file_size bigint) RETURNS boolean LANGUAGE plpgsql AS $$ BEGIN IF public.has_role(p_actor_id,'nurse') THEN RAISE EXCEPTION 'Access denied.'; END IF; RETURN true; END $$;
    CREATE FUNCTION public.archive_caregiver_document(p_document_id uuid,p_actor_id uuid) RETURNS boolean LANGUAGE plpgsql AS $$ BEGIN IF public.has_role(p_actor_id,'nurse') THEN RAISE EXCEPTION 'Access denied.'; END IF; RETURN true; END $$;
    CREATE FUNCTION public.replace_caregiver_document(p_actor_id uuid,p_old_document_id uuid,p_new_document_id uuid,p_object_path text,p_file_name text,p_mime_type text,p_file_size bigint,p_note text) RETURNS boolean LANGUAGE plpgsql AS $$ BEGIN IF p_actor_id IS NULL OR NOT public.has_role(p_actor_id,'admin') OR public.has_role(p_actor_id,'nurse') THEN RAISE EXCEPTION 'Admin access required.'; END IF; RETURN true; END $$;
    GRANT USAGE ON SCHEMA auth,storage,public TO authenticated,anon;
    GRANT SELECT ON public.user_roles,public.caregivers TO authenticated;
    GRANT ALL ON storage.objects TO authenticated;
    ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
    CREATE POLICY own_roles ON public.user_roles FOR SELECT TO authenticated USING(user_id=(select auth.uid()));`);
  await db.exec(sql);
  await db.exec(rolePrioritySql);
}, 20000);
beforeEach(async () => {
  await db.exec("RESET ROLE; TRUNCATE public.user_roles,public.caregivers,public.nurse_assessments,public.agency_form_defaults,storage.objects");
  await db.query("insert into public.user_roles values($1,'admin'),($2,'caregiver'),($3,'nurse')", [admin,testUser,nurse]);
  await db.query("insert into public.caregivers values($1,$2)", [testCaregiver,testUser]);
  await db.exec("insert into public.agency_form_defaults(provider_name,in_service_program_start_date) values('Synthetic Test Agency','2026-01-01')");
  for (const bucket of ['client-documents','nurse-credentials','orientation-audio']) {
    await insertFile(bucket,testUser,`${testUser}/own.pdf`);
    await insertFile(bucket,nurse,`${nurse}/nurse.pdf`);
    await insertFile(bucket,admin,`${admin}/office.pdf`);
    await insertFile(bucket,roleless,`${roleless}/roleless.pdf`);
  }
  await insertFile('lms-certificates',admin,`${testCaregiver}/own.pdf`);
  await insertFile('lms-certificates',admin,`${otherSyntheticFolder}/other.pdf`);
  await insertFile('caregiver-documents',admin,`${testCaregiver}/office.pdf`);
  await use(testUser);
});
afterAll(async () => { await db.close(); });

describe('private form and file security (isolated Test Caregiver fixtures)', () => {
  it('admins can read and change form defaults', async () => {
    await use(admin);
    expect((await db.query('select * from agency_form_defaults')).rows).toHaveLength(1);
    expect((await db.query("update agency_form_defaults set provider_name='New Synthetic Agency' returning provider_name")).rows).toEqual([{provider_name:'New Synthetic Agency'}]);
    expect((await db.query("insert into agency_form_defaults(provider_name) values('Second') returning id")).rows).toHaveLength(1);
    expect((await db.query("delete from agency_form_defaults returning id")).rows).toHaveLength(2);
  });
  it('caregivers and roleless accounts cannot read or change defaults', async () => {
    for (const uid of [testUser,roleless]) {
      await use(uid);
      expect((await db.query('select * from agency_form_defaults')).rows).toEqual([]);
      expect((await db.query("update agency_form_defaults set provider_name='Denied' returning id")).rows).toEqual([]);
      await expect(db.query("insert into agency_form_defaults(provider_name) values('Denied')")).rejects.toThrow(/row-level security/);
    }
  });
  it('nurses can read only when assigned a 618 assessment, never change defaults', async () => {
    await use(nurse,nurseId);
    expect((await db.query('select * from agency_form_defaults')).rows).toEqual([]);
    await db.exec('RESET ROLE');
    await db.query("insert into nurse_assessments values($1,'Nurse Visit')",[nurseId]);
    await use(nurse,nurseId);
    expect((await db.query('select * from agency_form_defaults')).rows).toEqual([]);
    await db.exec('RESET ROLE');
    await db.query("insert into nurse_assessments values($1,'618')",[nurseId]);
    await use(nurse,nurseId);
    expect((await db.query('select * from agency_form_defaults')).rows).toHaveLength(1);
    expect((await db.query("update agency_form_defaults set provider_name='Denied' returning id")).rows).toEqual([]);
    await expect(db.query("insert into agency_form_defaults(provider_name) values('Denied')")).rejects.toThrow(/row-level security/);
  });
  it('preserves the training start date without exposing defaults to caregivers', async () => {
    expect((await db.query<{value:string}>('select get_in_service_program_start()::text value')).rows[0]?.value).toBe('2026-01-01');
    expect((await db.query('select * from agency_form_defaults')).rows).toEqual([]);
    await use(roleless);
    await expect(db.query('select get_in_service_program_start()')).rejects.toThrow('assigned role');
  });
  it('admins can read and upload all non-gateway folders', async () => {
    await use(admin);
    for (const bucket of ['client-documents','nurse-credentials','orientation-audio','lms-certificates']) {
      expect((await readFiles(bucket)).length).toBe(bucket==='lms-certificates'?2:4);
      await insertFile(bucket,admin);
    }
  });
  it('other users can read and upload only their own client files', async () => {
    expect(await readFiles('client-documents')).toEqual([`${testUser}/own.pdf`]);
    await insertFile('client-documents',testUser);
    await expect(insertFile('client-documents',admin)).rejects.toThrow(/row-level security/);
    await expect(db.query("update storage.objects set owner_id=$1 where bucket_id='client-documents' returning id",[admin])).rejects.toThrow(/row-level security/);
  });
  it('only the uploading nurse or an admin can open nurse credentials', async () => {
    expect(await readFiles('nurse-credentials')).toEqual([]);
    await use(nurse);
    expect(await readFiles('nurse-credentials')).toEqual([`${nurse}/nurse.pdf`]);
    await insertFile('nurse-credentials',nurse);
    await expect(insertFile('nurse-credentials',nurse,`${testUser}/forged.pdf`)).rejects.toThrow(/row-level security/);
  });
  it('caregivers can read only certificates in their own folder', async () => {
    expect(await readFiles('lms-certificates')).toEqual([`${testCaregiver}/own.pdf`]);
    await use(nurse);
    expect(await readFiles('lms-certificates')).toEqual([]);
  });
  it('role-bearing users can play all audio, but only admins can change it', async () => {
    expect(await readFiles('orientation-audio')).toHaveLength(4);
    await expect(insertFile('orientation-audio',testUser)).rejects.toThrow(/row-level security/);
    expect((await db.query("update storage.objects set name='denied' where bucket_id='orientation-audio' returning id")).rows).toEqual([]);
    expect((await db.query("delete from storage.objects where bucket_id='orientation-audio' returning id")).rows).toEqual([]);
  });
  it('roleless accounts cannot access any folder, even their own uploads', async () => {
    await use(roleless);
    for (const bucket of ['client-documents','nurse-credentials','lms-certificates','orientation-audio','caregiver-documents']) {
      expect(await readFiles(bucket)).toEqual([]);
      await expect(insertFile(bucket,roleless)).rejects.toThrow(/row-level security/);
    }
  });
  it('caregiver documents remain gateway-only, including for admins', async () => {
    for (const uid of [admin,testUser]) {
      await use(uid);
      expect(await readFiles('caregiver-documents')).toEqual([]);
      await expect(insertFile('caregiver-documents',uid)).rejects.toThrow(/row-level security/);
    }
  });
  it('the gateway lets admins open and upload any caregiver folder', () => {
    expect(canRead(['admin'],false,false)).toBe(true);
    expect(canUpload(['admin'],false,'photo_id',false)).toBe(true);
    expect(canUpload(['admin'],false,'tax_payroll_forms',false)).toBe(true);
    expect(canRead(['admin','nurse'],false,false)).toBe(true);
  });
  it('document functions retain administrator priority over a secondary nurse role', async () => {
    await db.exec('RESET ROLE');
    await db.query("insert into user_roles values($1,'nurse')", [admin]);
    await use(admin);
    expect((await db.query('select register_caregiver_document($1,$2,$2,$2,$3,$3,$3,1) allowed',[admin,testCaregiver,'test'])).rows).toEqual([{allowed:true}]);
    expect((await db.query('select archive_caregiver_document($1,$2) allowed',[testCaregiver,admin])).rows).toEqual([{allowed:true}]);
    expect((await db.query('select replace_caregiver_document($1,$2,$2,$3,$3,$3,1,$3) allowed',[admin,testCaregiver,'test'])).rows).toEqual([{allowed:true}]);
    await use(nurse);
    await expect(db.query('select register_caregiver_document($1,$2,$2,$2,$3,$3,$3,1)',[nurse,testCaregiver,'test'])).rejects.toThrow('Access denied');
    await expect(db.query('select replace_caregiver_document($1,$2,$2,$3,$3,$3,1,$3)',[nurse,testCaregiver,'test'])).rejects.toThrow('Admin access');
  });
  it('the gateway denies other caregiver and office uploads, even in the own folder', () => {
    expect(canRead(['caregiver'],true,true)).toBe(true);
    expect(canRead(['caregiver'],false,true)).toBe(false);
    expect(canRead(['caregiver'],false,false)).toBe(false);
    expect(canRead(['caregiver'],true,false)).toBe(false);
    expect(canUpload(['caregiver'],false,'photo_id',false)).toBe(false);
    expect(canRead([],true,true)).toBe(false);
    expect(canUseDocuments(['nurse'])).toBe(false);
  });
  it('private nurse downloads accept existing paths and legacy public URLs without fetching public links', () => {
    expect(nurseCredentialPath(`${nurse}/test.pdf`)).toBe(`${nurse}/test.pdf`);
    expect(nurseCredentialPath(`https://example.invalid/storage/v1/object/public/nurse-credentials/${nurse}/test.pdf`)).toBe(`${nurse}/test.pdf`);
    expect(() => nurseCredentialPath('https://example.invalid/test.pdf')).toThrow('Invalid');
    expect(() => nurseCredentialPath('../test.pdf')).toThrow('Invalid');
  });
});
