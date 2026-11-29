DO $$ DECLARE signature text; definition text; BEGIN
  FOREACH signature IN ARRAY ARRAY['public.archive_caregiver_document(uuid,uuid)', 'public.replace_caregiver_document(uuid,uuid,uuid,text,text,text,bigint,text)'] LOOP
    SELECT pg_get_functiondef(signature::regprocedure) INTO definition;
    definition := replace(definition, 'IF public.has_role(p_actor_id,''nurse'') THEN', 'IF public.has_role(p_actor_id,''nurse'') AND NOT public.has_role(p_actor_id,''admin'') THEN');
    definition := replace(definition, 'IF p_actor_id IS NULL OR NOT public.has_role(p_actor_id,''admin'') OR public.has_role(p_actor_id,''nurse'') THEN', 'IF p_actor_id IS NULL OR NOT public.has_role(p_actor_id,''admin'') THEN');
    EXECUTE definition;
  END LOOP;
END $$;