-- Aktifkan ekstensi UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tabel Pengguna Utama (Terhubung ke Supabase Auth)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username VARCHAR(50) UNIQUE NOT NULL, -- NISN untuk siswa, username untuk guru
  role VARCHAR(20) NOT NULL CHECK (role IN ('student', 'teacher')),
  account_status VARCHAR(30) NOT NULL DEFAULT 'pending' 
    CHECK (account_status IN ('pending', 'approved', 'rejected', 'disabled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Profil Siswa
CREATE TABLE public.students (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  nisn VARCHAR(20) UNIQUE NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  class_name VARCHAR(30) NOT NULL,
  avatar_code VARCHAR(20) NOT NULL DEFAULT 'arka' 
    CHECK (avatar_code IN ('arka', 'nara', 'bima', 'lila', 'rafi', 'kira')),
  xp INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Level Pembelajaran (4 Level)
CREATE TABLE public.levels (
  id SERIAL PRIMARY KEY,
  level_number INT UNIQUE NOT NULL CHECK (level_number BETWEEN 1 AND 4),
  title VARCHAR(100) NOT NULL,
  topic VARCHAR(150) NOT NULL,
  character_name VARCHAR(50) NOT NULL,
  story_intro TEXT NOT NULL,
  theme_color VARCHAR(20) NOT NULL DEFAULT '#60A5FA'
);

-- 4. Sublevel Pembelajaran (3 Sublevel per Level)
CREATE TABLE public.sublevels (
  id SERIAL PRIMARY KEY,
  level_id INT NOT NULL REFERENCES public.levels(id) ON DELETE CASCADE,
  sublevel_code VARCHAR(10) UNIQUE NOT NULL, -- Contoh: '1.1', '1.2'
  title VARCHAR(150) NOT NULL,
  order_index INT NOT NULL
);

-- 5. Konten Pembelajaran (Cerita, Eksplorasi, Materi, Contoh Soal)
CREATE TABLE public.learning_contents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sublevel_id INT NOT NULL REFERENCES public.sublevels(id) ON DELETE CASCADE,
  section_type VARCHAR(20) NOT NULL CHECK (section_type IN ('story', 'exploration', 'material', 'example')),
  title VARCHAR(150) NOT NULL,
  content_json JSONB NOT NULL, -- Menyimpan teks, rumus, tabel, konfigurasi grafik
  order_index INT NOT NULL DEFAULT 1
);

-- 6. Bank Soal & Versioning
CREATE TABLE public.questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sublevel_id INT REFERENCES public.sublevels(id) ON DELETE SET NULL,
  category VARCHAR(20) NOT NULL CHECK (category IN ('practice', 'mission', 'evaluation', 'pretest', 'posttest')),
  numeracy_indicator INT NOT NULL CHECK (numeracy_indicator BETWEEN 1 AND 4),
  question_type VARCHAR(25) NOT NULL CHECK (question_type IN ('mcq', 'complex_mcq', 'short_answer', 'essay')),
  difficulty VARCHAR(15) NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  current_version INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.question_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  version_number INT NOT NULL,
  stem_text TEXT NOT NULL,
  media_config JSONB, -- Grafik Kartesius, tabel, atau gambar pendukung
  points INT NOT NULL DEFAULT 10,
  correct_answer_json JSONB NOT NULL,
  explanation TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(question_id, version_number)
);

CREATE TABLE public.question_options (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_version_id UUID NOT NULL REFERENCES public.question_versions(id) ON DELETE CASCADE,
  option_label VARCHAR(5) NOT NULL,
  option_text TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT FALSE
);

-- 7. Konfigurasi Evaluasi, Pretest, Posttest & Misi
CREATE TABLE public.evaluations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  eval_code VARCHAR(30) UNIQUE NOT NULL, -- 'PRETEST', 'EVAL_L1', ..., 'POSTTEST'
  title VARCHAR(120) NOT NULL,
  level_id INT REFERENCES public.levels(id) ON DELETE SET NULL,
  duration_minutes INT NOT NULL DEFAULT 45,
  max_attempts INT NOT NULL DEFAULT 1,
  passing_score INT NOT NULL DEFAULT 75,
  show_answers_to_student BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE public.evaluation_questions (
  evaluation_id UUID NOT NULL REFERENCES public.evaluations(id) ON DELETE CASCADE,
  question_version_id UUID NOT NULL REFERENCES public.question_versions(id) ON DELETE RESTRICT,
  order_index INT NOT NULL,
  PRIMARY KEY (evaluation_id, question_version_id)
);

-- 8. Percobaan & Jawaban Siswa
CREATE TABLE public.student_attempts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  evaluation_id UUID NOT NULL REFERENCES public.evaluations(id) ON DELETE CASCADE,
  attempt_number INT NOT NULL DEFAULT 1,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  finished_at TIMESTAMPTZ,
  total_score NUMERIC(5,2) DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted', 'graded'))
);

CREATE TABLE public.student_answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  attempt_id UUID NOT NULL REFERENCES public.student_attempts(id) ON DELETE CASCADE,
  question_version_id UUID NOT NULL REFERENCES public.question_versions(id) ON DELETE RESTRICT,
  answer_json JSONB NOT NULL,
  is_correct BOOLEAN,
  score_awarded NUMERIC(5,2) NOT NULL DEFAULT 0
);

CREATE TABLE public.teacher_grades (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_answer_id UUID UNIQUE NOT NULL REFERENCES public.student_answers(id) ON DELETE CASCADE,
  graded_by UUID NOT NULL REFERENCES public.users(id),
  manual_score NUMERIC(5,2) NOT NULL,
  teacher_comment TEXT,
  graded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Misi & Kontrol Akses Guru
CREATE TABLE public.missions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sublevel_id INT UNIQUE NOT NULL REFERENCES public.sublevels(id) ON DELETE CASCADE,
  title VARCHAR(120) NOT NULL,
  story_context TEXT NOT NULL,
  xp_reward INT NOT NULL DEFAULT 50
);

CREATE TABLE public.access_controls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  target_type VARCHAR(20) NOT NULL CHECK (target_type IN ('mission', 'evaluation')),
  target_id UUID NOT NULL, -- ID misi atau ID evaluasi
  class_name VARCHAR(30), -- NULL berarti berlaku untuk semua kelas
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE, -- Override khusus siswa tertentu
  is_unlocked BOOLEAN NOT NULL DEFAULT FALSE,
  open_at TIMESTAMPTZ,
  close_at TIMESTAMPTZ
);

-- 10. Progres Belajar, Reset Password, Badge & Log
CREATE TABLE public.student_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  sublevel_id INT NOT NULL REFERENCES public.sublevels(id) ON DELETE CASCADE,
  material_completed BOOLEAN NOT NULL DEFAULT FALSE,
  practice_completed BOOLEAN NOT NULL DEFAULT FALSE,
  mission_completed BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(student_id, sublevel_id)
);

CREATE TABLE public.password_reset_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'used')),
  reset_token_hash TEXT,
  expires_at TIMESTAMPTZ,
  reviewed_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  badge_code VARCHAR(40) NOT NULL,
  badge_name VARCHAR(100) NOT NULL,
  awarded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(student_id, badge_code)
);

CREATE TABLE public.activity_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  action VARCHAR(100) NOT NULL,
  details JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- KEAMANAN ROW LEVEL SECURITY (RLS) - PRIVASI KETAT ANTAR-SISWA
-- ============================================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

-- Helper function cek role guru
CREATE OR REPLACE FUNCTION public.is_teacher()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'teacher' AND account_status = 'approved'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Kebijakan Tabel Students: Siswa hanya baca/edit profil sendiri; Guru baca/edit semua
CREATE POLICY "student_read_own" ON public.students
  FOR SELECT USING (user_id = auth.uid() OR public.is_teacher());

CREATE POLICY "student_update_own_avatar" ON public.students
  FOR UPDATE USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "teacher_manage_students" ON public.students
  FOR ALL USING (public.is_teacher());

-- Kebijakan Progres & Evaluasi: Siswa hanya melihat hasil miliknya sendiri
CREATE POLICY "student_own_progress" ON public.student_progress
  FOR ALL USING (
    student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
    OR public.is_teacher()
  );

CREATE POLICY "student_own_attempts" ON public.student_attempts
  FOR ALL USING (
    student_id IN (SELECT id FROM public.students WHERE user_id = auth.uid())
    OR public.is_teacher()
  );

CREATE POLICY "student_own_answers" ON public.student_answers
  FOR ALL USING (
    attempt_id IN (
      SELECT sa.id FROM public.student_attempts sa
      JOIN public.students s ON sa.student_id = s.id
      WHERE s.user_id = auth.uid()
    )
    OR public.is_teacher()
  );
