CREATE TABLE public.caregiver_sign_in_history (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), caregiver_id uuid NOT NULL REFERENCES public.caregivers(id),
 user_id uuid NOT NULL, signed_in_at timestamptz NOT NULL, event_key text NOT NULL UNIQUE,
 source text NOT NULL CHECK(source IN ('retained_session','last_sign_in_only','verified_session')),
 recorded_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.caregiver_sign_in_history TO authenticated;
GRANT ALL ON public.caregiver_sign_in_history TO service_role;
ALTER TABLE public.caregiver_sign_in_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read caregiver sign-ins" ON public.caregiver_sign_in_history FOR SELECT TO authenticated USING(public.has_role(auth.uid(),'admin'));
CREATE INDEX caregiver_sign_in_history_caregiver_idx ON public.caregiver_sign_in_history(caregiver_id,signed_in_at DESC);
CREATE FUNCTION public.guard_caregiver_sign_in_history() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN RAISE EXCEPTION 'Sign-in history is append-only.'; END $$;
CREATE TRIGGER caregiver_sign_in_history_immutable BEFORE UPDATE OR DELETE ON public.caregiver_sign_in_history FOR EACH ROW EXECUTE FUNCTION public.guard_caregiver_sign_in_history();
INSERT INTO public.caregiver_sign_in_history(caregiver_id,user_id,signed_in_at,event_key,source)
 SELECT c.id,s.user_id,s.created_at,'session:'||s.id,'retained_session' FROM public.caregivers c JOIN auth.sessions s ON s.user_id=c.auth_user_id
 WHERE public.has_role(s.user_id,'caregiver') ON CONFLICT(event_key) DO NOTHING;
INSERT INTO public.caregiver_sign_in_history(caregiver_id,user_id,signed_in_at,event_key,source)
 SELECT c.id,u.id,u.last_sign_in_at,'last:'||u.id||':'||u.last_sign_in_at,'last_sign_in_only' FROM public.caregivers c JOIN auth.users u ON u.id=c.auth_user_id
 WHERE u.last_sign_in_at IS NOT NULL AND public.has_role(u.id,'caregiver')
 AND NOT EXISTS(SELECT 1 FROM public.caregiver_sign_in_history h WHERE h.user_id=u.id AND abs(extract(epoch FROM h.signed_in_at-u.last_sign_in_at))<2)
 ON CONFLICT(event_key) DO NOTHING;
CREATE FUNCTION public.record_caregiver_sign_in() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v_user uuid:=auth.uid(); v_session uuid:=nullif(auth.jwt()->>'session_id','')::uuid;
BEGIN
 IF v_user IS NULL OR NOT public.has_role(v_user,'caregiver') THEN RETURN; END IF;
 INSERT INTO public.caregiver_sign_in_history(caregiver_id,user_id,signed_in_at,event_key,source)
 SELECT c.id,v_user,s.created_at,'session:'||s.id,'verified_session' FROM public.caregivers c JOIN auth.sessions s ON s.user_id=c.auth_user_id
 WHERE c.auth_user_id=v_user AND s.id=v_session ON CONFLICT(event_key) DO NOTHING;
END $$;
REVOKE ALL ON FUNCTION public.record_caregiver_sign_in() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.record_caregiver_sign_in() TO authenticated;
CREATE FUNCTION public.caregiver_progress_excluded(p_name text,p_email text) RETURNS boolean LANGUAGE sql IMMUTABLE AS $$
 SELECT coalesce(p_name,'') ~* '(^|[[:space:]])(test|demo|sample)([[:space:]]|$)'
 OR coalesce(p_email,'') ~* '(@example\.(invalid|com|org)|@[^@]*\.invalid$|^test[-+._@])'
 OR (lower(p_name) IN ('maria santos','david wilson','sarah johnson','lisa garcia') AND lower(coalesce(p_email,'')) LIKE '%@email.com')
$$;
CREATE FUNCTION public.caregiver_progress_data() RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 WITH people AS (
 SELECT c.id,c.first_name||' '||c.last_name name,c.email,c.auth_user_id,u.email account_email,u.last_sign_in_at,
 CASE WHEN nullif(trim(c.email),'') IS NULL THEN 'No email on file'
 WHEN u.id IS NOT NULL AND lower(trim(c.email))<>lower(trim(u.email)) THEN 'Email mismatch'
 WHEN u.id IS NULL THEN 'No account'
 WHEN NOT public.has_role(u.id,'caregiver') THEN 'Account not set up'
 ELSE 'Ready' END access_state
 FROM public.caregivers c LEFT JOIN auth.users u ON u.id=c.auth_user_id
 WHERE c.status='active' AND NOT public.caregiver_progress_excluded(c.first_name||' '||c.last_name,c.email)
 ), required AS (SELECT * FROM public.lms_courses WHERE session_number BETWEEN 1 AND 12), details AS (
 SELECT p.id caregiver_id,r.session_number,r.title,
 coalesce(bool_or(a.status='completed'),false) completed,
 max(a.completed_at) FILTER(WHERE a.status='completed') completed_at,
 coalesce(max(v.percent_complete),0) video_percent,max(q.best_score) best_score,
 coalesce(sum(s.attempts_since_reset),0) tries_used,
 coalesce(bool_or(public.training_quiz_needs_reset(a.status,r.max_attempts,s.attempts_since_reset,s.failed_since_reset)),false) locked,
 coalesce(bool_or(coalesce(v.watched_seconds,0)>0 OR coalesce(s.total_attempts,0)>0 OR a.status='completed'),false) started
 FROM people p CROSS JOIN required r
 LEFT JOIN public.lms_assignments a ON a.caregiver_id=p.id AND a.course_id=r.id
 LEFT JOIN public.lms_video_progress v ON v.assignment_id=a.id
 LEFT JOIN LATERAL public.training_quiz_attempt_state(a.id) s ON a.id IS NOT NULL
 LEFT JOIN LATERAL(SELECT max(score) best_score FROM public.lms_quiz_attempts WHERE assignment_id=a.id) q ON true
 GROUP BY p.id,r.session_number,r.title
 ), session_rows AS (
 SELECT *,CASE WHEN completed THEN 'Complete' WHEN locked THEN 'Locked' WHEN started THEN 'In progress' ELSE 'Not started' END status FROM details
 ), rollup AS (
 SELECT caregiver_id,count(DISTINCT session_number) FILTER(WHERE completed)::integer completed,
 bool_or(started) started,count(*) FILTER(WHERE locked)::integer locked,
 jsonb_agg(to_jsonb(d)-'caregiver_id' ORDER BY session_number) sessions FROM session_rows d GROUP BY caregiver_id
 ), history AS (
 SELECT caregiver_id,min(signed_in_at) first_sign_in,max(signed_in_at) last_sign_in,count(*)::integer sign_ins,
 jsonb_agg(jsonb_build_object('at',signed_in_at,'source',source) ORDER BY signed_in_at DESC) events FROM public.caregiver_sign_in_history GROUP BY caregiver_id
 ), rows AS (
 SELECT p.id,p.name,p.email,p.account_email,p.access_state,
 CASE WHEN coalesce(r.completed,0)=12 THEN 'Complete' WHEN coalesce(r.started,false) THEN 'In progress'
 WHEN coalesce(h.sign_ins,0)=0 AND p.last_sign_in_at IS NULL THEN 'Never signed in' ELSE 'Signed in but not started' END progress_status,
 coalesce(r.completed,0) completed,round(coalesce(r.completed,0)*100.0/12)::integer percent,
 coalesce(r.completed,0) hours,coalesce(r.locked,0) locked,h.first_sign_in,
 coalesce(h.last_sign_in,p.last_sign_in_at) last_sign_in,coalesce(h.sign_ins,0) sign_ins,
 coalesce(r.sessions,'[]'::jsonb) sessions,coalesce(h.events,'[]'::jsonb) history
 FROM people p LEFT JOIN rollup r ON r.caregiver_id=p.id LEFT JOIN history h ON h.caregiver_id=p.id
 ) SELECT jsonb_build_object('generated_at',now(),'rows',coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY name) FROM rows x),'[]'::jsonb),
 'history_start',(SELECT min(signed_in_at) FROM public.caregiver_sign_in_history h JOIN people p ON p.id=h.caregiver_id),
 'history_note','Past sign-ins include surviving sessions and any distinct last-sign-in timestamp. Earlier deleted sessions are unavailable; first dates and counts are known-history lower bounds. New portal sign-ins are recorded once per verified session.')
$$;
REVOKE ALL ON FUNCTION public.caregiver_progress_data() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.caregiver_progress_data() TO service_role;
CREATE FUNCTION public.admin_caregiver_progress() RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Only admins can view caregiver progress.' USING ERRCODE='42501'; END IF;
 RETURN public.caregiver_progress_data();
END $$;
REVOKE ALL ON FUNCTION public.admin_caregiver_progress() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.admin_caregiver_progress() TO authenticated,service_role;