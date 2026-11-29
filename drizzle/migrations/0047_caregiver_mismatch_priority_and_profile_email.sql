DO $patch$
DECLARE definition text;
BEGIN
 SELECT pg_get_functiondef('public.caregiver_access_snapshot(uuid,uuid)'::regprocedure) INTO definition;
 IF position('WHEN v_email='''' THEN ''no_email''' IN definition)=0 THEN RAISE EXCEPTION 'Unexpected snapshot definition'; END IF;
 definition:=replace(definition,'WHEN v_email='''' THEN ''no_email''','WHEN mismatch THEN ''not_set_up'' WHEN v_email='''' THEN ''no_email''');
 definition:=replace(definition,'''can_update_email'',can_update,','''can_use_account_email'',(mismatch AND NOT protected AND linked.email IS NOT NULL AND linked.email ~ ''^[^\s@]+@[^\s@]+\.[^\s@]+$'' AND NOT EXISTS(SELECT 1 FROM public.caregivers other_c WHERE other_c.id<>c.id AND (other_c.auth_user_id=linked.id OR lower(regexp_replace(coalesce(other_c.email,''''),''\s'','''',''g''))=lower(regexp_replace(linked.email,''\s'','''',''g'')))) AND NOT EXISTS(SELECT 1 FROM public.caregiver_email_repairs r WHERE r.caregiver_id=c.id AND r.state=''pending'' AND r.expires_at>now())),''can_update_email'',can_update,');
 IF position('can_use_account_email' IN definition)=0 THEN RAISE EXCEPTION 'Snapshot patch unavailable'; END IF;
 EXECUTE definition;
END $patch$;
CREATE FUNCTION public.use_caregiver_sign_in_email(p_actor_id uuid,p_caregiver_id uuid,p_email text,p_name text,p_account_email text,p_request_id uuid) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE s jsonb; c public.caregivers%ROWTYPE; linked auth.users%ROWTYPE; detail text; other_name text;
BEGIN
 IF p_actor_id IS NULL OR NOT public.has_role(p_actor_id,'admin') THEN RAISE EXCEPTION 'Only admins can manage caregiver sign-in access'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(lower(regexp_replace(coalesce(p_account_email,''),'\s','','g')),0));
 LOCK TABLE public.caregivers,public.user_roles IN SHARE ROW EXCLUSIVE MODE;
 SELECT * INTO c FROM public.caregivers WHERE id=p_caregiver_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Caregiver not found'; END IF;
 SELECT * INTO linked FROM auth.users WHERE id=c.auth_user_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Connected account unavailable. Refresh access.'; END IF;
 s:=public.caregiver_access_snapshot(p_actor_id,p_caregiver_id);
 IF s->>'email' IS DISTINCT FROM p_email OR s->>'caregiver_name' IS DISTINCT FROM p_name OR linked.email IS DISTINCT FROM p_account_email OR NOT coalesce((s->>'email_mismatch')::boolean,false) THEN RAISE EXCEPTION 'The profile or connected account changed. Refresh and confirm again.'; END IF;
 IF public.has_role(linked.id,'admin') OR public.has_role(linked.id,'nurse') THEN RAISE EXCEPTION 'Admin and nurse accounts cannot be changed here'; END IF;
 SELECT first_name||' '||last_name INTO other_name FROM public.caregivers WHERE id<>c.id AND (auth_user_id=linked.id OR lower(regexp_replace(coalesce(email,''),'\s','','g'))=lower(regexp_replace(linked.email,'\s','','g'))) LIMIT 1;
 IF other_name IS NOT NULL THEN RAISE EXCEPTION 'This email is already connected to %. Use a different email for her caregiver access.',other_name; END IF;
 IF (SELECT count(*) FROM auth.users WHERE lower(regexp_replace(email,'\s','','g'))=lower(regexp_replace(linked.email,'\s','','g')))<>1 THEN RAISE EXCEPTION 'More than one account uses this email. Access needs office review.'; END IF;
 IF NOT coalesce((s->>'can_use_account_email')::boolean,false) THEN RAISE EXCEPTION '%',coalesce(s->>'problem','This record email change is not available. Refresh access.'); END IF;
 PERFORM public.record_caregiver_access_event(p_actor_id,c.id,linked.email,p_request_id,'requested','Use connected sign-in account email on her record: '||coalesce(c.email,'')||' to '||linked.email||'.');
 UPDATE public.caregivers SET email=linked.email WHERE id=c.id;
 detail:='Email on her record changed from '||coalesce(c.email,'(blank)')||' to '||linked.email||'. Sign-in account, confirmation, roles and connection unchanged. No training or onboarding records changed; no email sent.';
 PERFORM public.record_caregiver_access_event(p_actor_id,c.id,linked.email,p_request_id,'succeeded',detail);
 RETURN jsonb_build_object('access',public.caregiver_access_snapshot(p_actor_id,c.id)-'account_id'-'connected_account_id','summary',detail);
END $$;
REVOKE ALL ON FUNCTION public.use_caregiver_sign_in_email(uuid,uuid,text,text,text,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.use_caregiver_sign_in_email(uuid,uuid,text,text,text,uuid) TO service_role;