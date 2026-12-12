-- 1. Aktifkan RLS & Buka Akses Baca Publik untuk Konten Belajar & Latihan Mandiri
ALTER TABLE public.levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sublevels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_contents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.evaluation_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.access_controls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.password_reset_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Kebijakan Baca Publik (Tanpa Login & Login)
CREATE POLICY "public_read_levels" ON public.levels FOR SELECT USING (true);
CREATE POLICY "public_read_sublevels" ON public.sublevels FOR SELECT USING (true);
CREATE POLICY "public_read_contents" ON public.learning_contents FOR SELECT USING (true);
CREATE POLICY "public_read_questions" ON public.questions FOR SELECT USING (is_active = true OR public.is_teacher());
CREATE POLICY "public_read_qversions" ON public.question_versions FOR SELECT USING (true);
CREATE POLICY "public_read_qoptions" ON public.question_options FOR SELECT USING (true);
CREATE POLICY "public_read_missions" ON public.missions FOR SELECT USING (true);
CREATE POLICY "public_read_evaluations" ON public.evaluations FOR SELECT USING (true);
CREATE POLICY "public_read_eval_questions" ON public.evaluation_questions FOR SELECT USING (true);
CREATE POLICY "public_read_access_controls" ON public.access_controls FOR SELECT USING (true);

-- Kebijakan Tulis Khusus Guru untuk Kurikulum, Bank Soal & Kontrol Akses
CREATE POLICY "teacher_all_questions" ON public.questions FOR ALL USING (public.is_teacher());
CREATE POLICY "teacher_all_qversions" ON public.question_versions FOR ALL USING (public.is_teacher());
CREATE POLICY "teacher_all_qoptions" ON public.question_options FOR ALL USING (public.is_teacher());
CREATE POLICY "teacher_all_access" ON public.access_controls FOR ALL USING (public.is_teacher());
CREATE POLICY "teacher_all_resets" ON public.password_reset_requests FOR ALL USING (public.is_teacher());
CREATE POLICY "teacher_all_grades" ON public.teacher_grades FOR ALL USING (public.is_teacher());

-- Kebijakan Users & Activity Logs
CREATE POLICY "users_read_own_or_teacher" ON public.users
  FOR SELECT USING (id = auth.uid() OR public.is_teacher());
CREATE POLICY "teacher_update_users" ON public.users
  FOR UPDATE USING (public.is_teacher());
CREATE POLICY "insert_activity_logs" ON public.activity_logs
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- 2. RPC Verifikasi Token Reset Password Satu Kali Pakai
CREATE OR REPLACE FUNCTION public.verify_reset_token(p_nisn VARCHAR, p_token VARCHAR)
RETURNS JSONB AS $$
DECLARE
  v_req RECORD;
BEGIN
  SELECT prr.id, prr.expires_at, s.user_id
  INTO v_req
  FROM public.password_reset_requests prr
  JOIN public.students s ON prr.student_id = s.id
  WHERE s.nisn = p_nisn
    AND prr.status = 'approved'
    AND prr.reset_token_hash = UPPER(TRIM(p_token))
  ORDER BY prr.created_at DESC
  LIMIT 1;

  IF v_req.id IS NULL THEN
    RETURN jsonb_build_object('valid', false, 'message', 'Kode token tidak valid atau belum disetujui guru.');
  END IF;

  IF v_req.expires_at < NOW() THEN
    UPDATE public.password_reset_requests SET status = 'rejected' WHERE id = v_req.id;
    RETURN jsonb_build_object('valid', false, 'message', 'Kode token sudah kedaluwarsa. Ajukan ulang ke guru.');
  END IF;

  UPDATE public.password_reset_requests SET status = 'used' WHERE id = v_req.id;
  RETURN jsonb_build_object('valid', true, 'user_id', v_req.user_id);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;