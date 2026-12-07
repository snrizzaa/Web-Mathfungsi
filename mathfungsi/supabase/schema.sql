-- MATHFUNGSI — skema PostgreSQL (Supabase)
create extension if not exists "pgcrypto";

create type user_role as enum ('teacher','student');
create type account_status as enum ('pending','approved','rejected','disabled');
create type question_type as enum ('mc','mcq','short','essay');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  role user_role not null default 'student',
  nisn text unique,
  kelas text,
  avatar text default 'arka',
  status account_status not null default 'pending',
  xp int not null default 0,
  badges jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

create table levels (
  id int primary key, slug text unique not null, title text not null,
  topic text, character text, goal text, story text
);

create table sublevels (
  id text primary key, level_id int references levels(id) on delete cascade,
  title text not null, objective text, story text,
  exploration jsonb, material jsonb, examples jsonb
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  level int, sublevel text, eval_id text,          -- eval_id: '1'|'2'|'3'|'4'|'pretest'|'posttest'
  indicator int not null check (indicator between 1 and 4),
  type question_type not null, difficulty text,
  question text not null, options jsonb, answer jsonb,
  explanation text, weight numeric not null default 1,
  active boolean not null default true,
  version int not null default 1,
  created_by uuid references profiles(id),
  created_at timestamptz default now()
);
create index on questions (eval_id);
create index on questions (sublevel);

create table access_controls (
  key text primary key,            -- 'mission:1.1' | 'eval:1' | 'eval:pretest'
  open boolean not null default false,
  start_at timestamptz, end_at timestamptz,
  duration int, max_attempts int, min_score int,
  updated_by uuid references profiles(id),
  updated_at timestamptz default now()
);

create table student_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  eval_id text not null,
  attempt_no int not null,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  duration_ms bigint,
  questions_snapshot jsonb not null,   -- versioning: soal tidak berubah walau diedit
  answers jsonb not null default '{}'::jsonb,
  manual_scores jsonb not null default '{}'::jsonb,
  total_score numeric default 0,
  graded boolean default false,
  note text
);
create index on student_attempts (user_id, eval_id);

create table teacher_grades (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid references student_attempts(id) on delete cascade,
  question_id uuid, score numeric, comment text,
  graded_by uuid references profiles(id), graded_at timestamptz default now()
);

create table student_progress (
  user_id uuid references profiles(id) on delete cascade,
  sublevel_id text,
  status text, score numeric, updated_at timestamptz default now(),
  primary key (user_id, sublevel_id)
);

create table missions (
  id text primary key, sublevel_id text references sublevels(id) on delete cascade,
  title text, prompt text, question_id uuid references questions(id)
);

create table account_approvals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  status account_status, acted_by uuid references profiles(id),
  acted_at timestamptz default now()
);

create table password_reset_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  status text not null default 'pending',
  token text, token_expires timestamptz, token_used boolean default false,
  created_at timestamptz default now(), resolved_at timestamptz
);

create table achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  badge text, awarded_at timestamptz default now()
);

create table activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references profiles(id),
  action text, detail jsonb, created_at timestamptz default now()
);

-- ===== Row Level Security =====
alter table profiles enable row level security;
alter table student_attempts enable row level security;
alter table student_progress enable row level security;
alter table password_reset_requests enable row level security;

create policy "own profile" on profiles for select using (auth.uid() = id);
create policy "teacher read all profiles" on profiles for select
  using (exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'teacher'));

create policy "own attempts" on student_attempts for select using (auth.uid() = user_id);
create policy "teacher read attempts" on student_attempts for select
  using (exists (select 1 from profiles p where p.id = auth.uid() and p.role = 'teacher'));

create policy "own progress" on student_progress for all using (auth.uid() = user_id);
create policy "own reset" on password_reset_requests for insert with check (auth.uid() = user_id);

-- Catatan: akses misi/evaluasi WAJIB diperiksa juga di server (Edge Function / RPC),
-- bukan hanya dengan menyembunyikan tombol di frontend.