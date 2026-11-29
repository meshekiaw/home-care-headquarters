CREATE OR REPLACE FUNCTION public.nurse_needs_618_defaults()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT public.has_role((select auth.uid()), 'nurse') AND EXISTS (
    SELECT 1 FROM public.nurse_assessments a
    WHERE a.assigned_nurse_id = (select public.current_nurse_id()) AND a.assessment_type = '618'
  );
$$;
REVOKE ALL ON FUNCTION public.nurse_needs_618_defaults() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.nurse_needs_618_defaults() TO authenticated, service_role;
DROP POLICY IF EXISTS "Authenticated can read agency form defaults" ON public.agency_form_defaults;
DROP POLICY IF EXISTS "Admins can insert agency form defaults" ON public.agency_form_defaults;
DROP POLICY IF EXISTS "Admins can update agency form defaults" ON public.agency_form_defaults;
ALTER TABLE public.agency_form_defaults ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.agency_form_defaults FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.agency_form_defaults TO authenticated;
GRANT ALL ON public.agency_form_defaults TO service_role;
CREATE POLICY "Admins and assigned 618 nurses read defaults" ON public.agency_form_defaults FOR SELECT TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin')) OR (select public.nurse_needs_618_defaults()));
CREATE POLICY "Admins insert defaults" ON public.agency_form_defaults FOR INSERT TO authenticated
WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update defaults" ON public.agency_form_defaults FOR UPDATE TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete defaults" ON public.agency_form_defaults FOR DELETE TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE OR REPLACE FUNCTION public.get_in_service_program_start()
RETURNS date LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = (select auth.uid())) THEN
    RAISE EXCEPTION 'A signed-in account with an assigned role is required.' USING ERRCODE = '42501';
  END IF;
  RETURN (SELECT in_service_program_start_date FROM public.agency_form_defaults LIMIT 1);
END;
$$;
REVOKE ALL ON FUNCTION public.get_in_service_program_start() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_in_service_program_start() TO authenticated, service_role;
DO $$ DECLARE p record; BEGIN
  FOR p IN SELECT policyname FROM pg_policies
    WHERE schemaname='storage' AND tablename='objects' AND permissive='PERMISSIVE'
  LOOP EXECUTE format('DROP POLICY %I ON storage.objects', p.policyname); END LOOP;
END $$;
CREATE POLICY "Role required for private files" ON storage.objects AS RESTRICTIVE FOR ALL TO anon, authenticated
USING (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = (select auth.uid())))
WITH CHECK (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = (select auth.uid())));
CREATE POLICY "Role-scoped private file reads" ON storage.objects FOR SELECT TO authenticated USING (
  (bucket_id = 'orientation-audio' AND EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = (select auth.uid())))
  OR (bucket_id IN ('client-documents','nurse-credentials','lms-certificates') AND (select public.has_role((select auth.uid()), 'admin')))
  OR (bucket_id = 'client-documents' AND owner_id = (select auth.uid()::text))
  OR (bucket_id = 'nurse-credentials' AND (select public.has_role((select auth.uid()), 'nurse')) AND owner_id = (select auth.uid()::text))
  OR (bucket_id = 'lms-certificates' AND (select public.has_role((select auth.uid()), 'caregiver')) AND (storage.foldername(name))[1] IN (
    SELECT c.id::text FROM public.caregivers c WHERE c.auth_user_id = (select auth.uid())
  ))
);
CREATE POLICY "Role-scoped private file uploads" ON storage.objects FOR INSERT TO authenticated WITH CHECK (
  (bucket_id IN ('client-documents','nurse-credentials','lms-certificates','orientation-audio') AND (select public.has_role((select auth.uid()), 'admin')))
  OR (bucket_id = 'client-documents' AND owner_id = (select auth.uid()::text))
  OR (bucket_id = 'nurse-credentials' AND (select public.has_role((select auth.uid()), 'nurse')) AND owner_id = (select auth.uid()::text) AND (storage.foldername(name))[1] = (select auth.uid()::text))
);
CREATE POLICY "Role-scoped private file updates" ON storage.objects FOR UPDATE TO authenticated USING (
  (bucket_id IN ('client-documents','nurse-credentials','lms-certificates','orientation-audio') AND (select public.has_role((select auth.uid()), 'admin')))
  OR (bucket_id = 'client-documents' AND owner_id = (select auth.uid()::text))
  OR (bucket_id = 'nurse-credentials' AND (select public.has_role((select auth.uid()), 'nurse')) AND owner_id = (select auth.uid()::text) AND (storage.foldername(name))[1] = (select auth.uid()::text))
) WITH CHECK (
  (bucket_id IN ('client-documents','nurse-credentials','lms-certificates','orientation-audio') AND (select public.has_role((select auth.uid()), 'admin')))
  OR (bucket_id = 'client-documents' AND owner_id = (select auth.uid()::text))
  OR (bucket_id = 'nurse-credentials' AND (select public.has_role((select auth.uid()), 'nurse')) AND owner_id = (select auth.uid()::text) AND (storage.foldername(name))[1] = (select auth.uid()::text))
);
CREATE POLICY "Role-scoped private file deletes" ON storage.objects FOR DELETE TO authenticated USING (
  (bucket_id IN ('client-documents','nurse-credentials','lms-certificates','orientation-audio') AND (select public.has_role((select auth.uid()), 'admin')))
  OR (bucket_id = 'client-documents' AND owner_id = (select auth.uid()::text))
  OR (bucket_id = 'nurse-credentials' AND (select public.has_role((select auth.uid()), 'nurse')) AND owner_id = (select auth.uid()::text) AND (storage.foldername(name))[1] = (select auth.uid()::text))
);
DO $$ DECLARE definition text; BEGIN
  SELECT pg_get_functiondef(oid) INTO definition FROM pg_proc
  WHERE oid = 'public.register_caregiver_document(uuid,uuid,uuid,uuid,text,text,text,bigint)'::regprocedure;
  definition := replace(definition,
    'IF public.has_role(p_actor_id,''nurse'') THEN',
    'IF public.has_role(p_actor_id,''nurse'') AND NOT public.has_role(p_actor_id,''admin'') THEN');
  EXECUTE definition;
END $$;