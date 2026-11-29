import { readFileSync } from 'node:fs';
import { transformSync } from 'esbuild';
import { z } from 'zod';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as access from '../../supabase/functions/caregiver-documents/access';
import * as uploads from '../../supabase/functions/caregiver-documents/upload-rules';

const userId='22222222-2222-4222-8222-222222222222';
const adminId='11111111-1111-4111-8111-111111111111';
const cgId='66666666-6666-4666-8666-666666666666';
const docId='88888888-8888-4888-8888-888888888888';
const ticketId='99999999-9999-4999-8999-999999999999';
let actor=userId, roles=['caregiver'], owner=userId, uploader=userId;
const downloaded=vi.fn(), logged=vi.fn(), uploaded=vi.fn();
let handler: (request: Request) => Promise<Response>;
const source=readFileSync(new URL('../../supabase/functions/caregiver-documents/index.ts',import.meta.url),'utf8').replace(/^import .*;\s*$/gm,'');
const compiled=transformSync(source,{loader:'ts',target:'es2022'}).code;
const service={
  from: (table:string) => {
    let operation='select';
    let values: Record<string,unknown>={};
    const result = () => {
      if(table==='user_roles') return {data:roles.map(role=>({role})),error:null};
      if(table==='caregivers') return {data:{id:cgId,auth_user_id:owner,status:'active',onboarding_required:true},error:null};
      if(table==='caregiver_documents') return {data:{id:docId,caregiver_id:cgId,uploaded_by:uploader,object_path:`${cgId}/photo_id/${docId}/test.pdf`,file_name:'test.pdf',mime_type:'application/pdf'},error:null};
      if(table==='caregiver_document_access_tickets') return {data:operation==='update'?{document_id:docId}:{id:ticketId,expires_at:values.expires_at},error:null};
      if(table==='caregiver_document_view_log') { logged(values); return {data:null,error:null}; }
      if(table==='caregiver_onboarding') return {data:{id:cgId},error:null};
      if(table==='caregiver_onboarding_steps') return {data:{id:cgId,status:'submitted'},error:null};
      return {data:null,error:null};
    };
    const chain={
      select: (_fields?:string) => chain,
      eq: (_field:string,_value:unknown) => chain,
      is: (_field:string,_value:unknown) => chain,
      gt: (_field:string,_value:unknown) => chain,
      insert: (data:Record<string,unknown>) => { operation='insert'; values=data; return chain; },
      update: (data:Record<string,unknown>) => { operation='update'; values=data; return chain; },
      maybeSingle: async () => result(),
      single: async () => result(),
      then: (resolve:(value:unknown)=>unknown) => Promise.resolve(result()).then(resolve),
    };
    return chain;
  },
  storage:{from:(_bucket:string)=>({
    download:async(path:string)=>{ downloaded(path); return {data:new Blob(['%PDF-1.7 synthetic']),error:null}; },
    upload:async(path:string,_file:File)=>{ uploaded(path); return {error:null}; },
  })},
  rpc:async(_name:string,_data:unknown)=>({data:{id:docId},error:null}),
};
const userClient={auth:{getUser:async()=>({data:{user:{id:actor}},error:null})}};
const createClient=(_url:string,_key:string,options:unknown)=> options && 'global' in Object(options)?userClient:service;
const Deno={serve:(callback:typeof handler)=>{handler=callback;},env:{get:(_name:string)=>'synthetic-test-only'}};
new Function('createClient','corsHeaders','z','ACCESS_TICKET_SECONDS','canArchive','canRead','canUpload','canUseDocuments','validateUpload','hasValidFileHeader','Deno',compiled)(createClient,{},z,access.ACCESS_TICKET_SECONDS,access.canArchive,access.canRead,access.canUpload,access.canUseDocuments,uploads.validateUpload,uploads.hasValidFileHeader,Deno);
const request=(body:object)=>handler(new Request('https://example.invalid/caregiver-documents',{method:'POST',headers:{Authorization:'Bearer synthetic-test-only','Content-Type':'application/json'},body:JSON.stringify(body)}));
beforeEach(()=>{ actor=userId;roles=['caregiver'];owner=userId;uploader=userId;vi.clearAllMocks(); });
describe('actual caregiver document handler with isolated Test Caregiver fixtures',()=>{
  it('admins open bytes from any caregiver folder and write the required view log',async()=>{
    actor=adminId;roles=['admin'];
    const ticket=await request({action:'request_access',document_id:docId});
    expect(ticket.status).toBe(200);
    const body=await ticket.json();
    expect(body.ticket).toBe(ticketId);
    const response=await request({action:'open',ticket:body.ticket});
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('%PDF-1.7 synthetic');
    expect(downloaded).toHaveBeenCalledWith(`${cgId}/photo_id/${docId}/test.pdf`);
    expect(logged).toHaveBeenCalledWith(expect.objectContaining({admin_id:adminId,caregiver_id:cgId,document_id:docId}));
  });
  it('Test Caregiver can request and open only her own upload',async()=>{
    const ticket=await request({action:'request_access',document_id:docId});
    expect(ticket.status).toBe(200);
    const response=await request({action:'open',ticket:ticketId});
    expect(response.status).toBe(200);
    expect(downloaded).toHaveBeenCalledOnce();
    expect(logged).not.toHaveBeenCalled();
  });
  it('a caregiver cannot open a file in another caregiver folder',async()=>{
    owner=adminId;
    expect((await request({action:'request_access',document_id:docId})).status).toBe(403);
    expect((await request({action:'open',ticket:ticketId})).status).toBe(403);
    expect(downloaded).not.toHaveBeenCalled();
  });
  it('a caregiver cannot open an office upload in her own folder',async()=>{
    uploader=adminId;
    expect((await request({action:'request_access',document_id:docId})).status).toBe(403);
    expect((await request({action:'open',ticket:ticketId})).status).toBe(403);
    expect(downloaded).not.toHaveBeenCalled();
  });
  it('roleless and nurse-only accounts cannot obtain caregiver bytes',async()=>{
    for(const denied of [[],['nurse']]){
      roles=denied;
      expect((await request({action:'request_access',document_id:docId})).status).toBe(403);
      expect((await request({action:'open',ticket:ticketId})).status).toBe(403);
    }
    expect(downloaded).not.toHaveBeenCalled();
  });
  it('admins can upload into Test Caregiver folders without owning that record',async()=>{
    actor=adminId;roles=['admin'];
    const body=new FormData();body.append('caregiver_id',cgId);body.append('step_key','photo_id');body.append('file',new File(['%PDF-1.7 synthetic'],'test.pdf',{type:'application/pdf'}));
    const response=await handler(new Request('https://example.invalid/caregiver-documents',{method:'POST',headers:{Authorization:'Bearer synthetic-test-only'},body}));
    expect(response.status).toBe(201);
    expect(uploaded).toHaveBeenCalledOnce();
  });
});
