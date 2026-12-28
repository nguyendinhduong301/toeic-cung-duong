-- ============================================================
-- Luyện thi TOEIC cùng Dương Đây Rồi! — PostgreSQL / Supabase Schema
-- Normalized relational schema with RBAC, Row Level Security (RLS),
-- triggers, indexes, and storage policies.
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- ROLES & PROFILES ----------
create table if not exists public.roles (
  id smallserial primary key,
  name text unique not null check (name in ('user', 'admin', 'super_admin'))
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text not null default 'Học viên Dương',
  avatar_url text,
  is_locked boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role_id smallint not null references public.roles(id) on delete cascade,
  primary key (user_id, role_id)
);

create or replace function public.has_role(check_role text)
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    where ur.user_id = auth.uid() and r.name = check_role
  );
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer as $$
  select public.has_role('admin') or public.has_role('super_admin');
$$;

create table if not exists public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  theme text not null default 'lavender',
  dark_mode boolean not null default false,
  font_size int not null default 16 check (font_size between 14 and 24),
  preferred_accent text not null default 'en-GB',
  auto_play_next boolean not null default true,
  daily_review_goal int not null default 20,
  sound_effects boolean not null default true,
  reduce_motion boolean not null default false,
  language text not null default 'vi',
  updated_at timestamptz not null default now()
);

create table if not exists public.user_goals (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  current_level text not null default 'elementary',
  current_score int,
  target_score int not null default 650 check (target_score between 300 and 990),
  exam_date date,
  daily_minutes int not null default 45,
  weakest_skill text not null default 'Dictation',
  purpose text,
  assigned_track_id text not null default '500-650',
  onboarding_completed boolean not null default false
);

-- ---------- VOCABULARY ----------
create table if not exists public.vocabulary_topics (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text
);

create table if not exists public.vocabulary (
  id uuid primary key default gen_random_uuid(),
  word text not null,
  pos text not null,
  uk_ipa text,
  us_ipa text,
  meaning_vi text not null,
  definition_en text,
  example_en text,
  example_vi text,
  synonyms text[] default '{}',
  antonyms text[] default '{}',
  word_family text[] default '{}',
  collocations text[] default '{}',
  phrasal_verbs text[] default '{}',
  difficulty text not null default 'Intermediate',
  topic_id uuid references public.vocabulary_topics(id) on delete set null,
  audio_url text,
  audio_provider text default 'web-speech',
  source_label text not null default 'Tự biên soạn nội bộ',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  unique (word, pos)
);

create table if not exists public.vocabulary_sets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.vocabulary_set_items (
  set_id uuid not null references public.vocabulary_sets(id) on delete cascade,
  vocab_id uuid not null references public.vocabulary(id) on delete cascade,
  primary key (set_id, vocab_id)
);

create table if not exists public.user_vocabulary (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  vocab_id uuid references public.vocabulary(id) on delete set null,
  set_name text not null default 'Mặc định',
  word text not null,
  pos text,
  uk_ipa text,
  meaning_vi text not null,
  example_en text,
  example_vi text,
  note text,
  is_favorite boolean not null default false,
  status text not null default 'new' check (status in ('new', 'learning', 'reviewing', 'mastered')),
  interval_days int not null default 0,
  ease_factor numeric(4,2) not null default 2.50,
  repetitions int not null default 0,
  lapses int not null default 0,
  due_date date not null default current_date,
  created_at timestamptz not null default now(),
  unique (user_id, set_name, word)
);

create table if not exists public.vocabulary_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  user_vocab_id uuid not null references public.user_vocabulary(id) on delete cascade,
  rating smallint not null check (rating in (0, 3, 4, 5)),
  interval_after int not null,
  reviewed_at timestamptz not null default now()
);

-- ---------- DICTATION ----------
create table if not exists public.dictation_lessons (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  level smallint not null check (level between 1 and 5),
  topic text not null,
  default_accent text not null default 'en-GB',
  description text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.dictation_sentences (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.dictation_lessons(id) on delete cascade,
  order_index int not null default 0,
  transcript text not null,
  translation_vi text,
  vocab_note text,
  grammar_note text,
  audio_url text
);

create table if not exists public.dictation_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.dictation_lessons(id) on delete cascade,
  sentence_id uuid not null references public.dictation_sentences(id) on delete cascade,
  user_input text not null,
  accuracy smallint not null check (accuracy between 0 and 100),
  listens int not null default 1,
  attempts int not null default 1,
  duration_sec int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- GRAMMAR ----------
create table if not exists public.grammar_topics (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null
);

create table if not exists public.grammar_lessons (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid references public.grammar_topics(id) on delete set null,
  title text not null,
  vietnamese_title text not null,
  level text not null default 'Cơ bản',
  content_md text not null,
  formulas text[] default '{}',
  signals text[] default '{}',
  tips text[] default '{}',
  is_published boolean not null default true
);

-- ---------- QUESTIONS & EXAMS ----------
create table if not exists public.question_groups (
  id uuid primary key default gen_random_uuid(),
  part smallint not null check (part between 1 and 7),
  title text,
  passage_type text,
  passage_text text,
  audio_transcript text,
  audio_url text,
  image_url text
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  group_id uuid references public.question_groups(id) on delete set null,
  part smallint not null check (part between 1 and 7),
  section text not null check (section in ('Listening', 'Reading')),
  topic text not null,
  difficulty text not null default 'Trung cấp',
  prompt text not null,
  correct_option smallint not null check (correct_option between 0 and 3),
  content_label text not null default 'Mô phỏng tự biên soạn',
  is_published boolean not null default true
);

create table if not exists public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  option_index smallint not null check (option_index between 0 and 3),
  text_en text not null,
  text_vi text,
  unique (question_id, option_index)
);

create table if not exists public.question_explanations (
  question_id uuid primary key references public.questions(id) on delete cascade,
  translation_vi text,
  explanation_vi text not null,
  grammar_point text,
  signal_words text,
  toeic_tip text,
  cached_by_ai boolean not null default false
);

create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null check (kind in ('mini', 'full', 'placement')),
  duration_minutes int not null,
  description text,
  is_published boolean not null default true
);

create table if not exists public.exam_questions (
  exam_id uuid not null references public.exams(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  order_index int not null default 0,
  primary key (exam_id, question_id)
);

create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  exam_id uuid references public.exams(id) on delete set null,
  title text not null,
  kind text not null,
  duration_sec int not null,
  listening_correct int not null default 0,
  listening_total int not null default 0,
  reading_correct int not null default 0,
  reading_total int not null default 0,
  estimated_total int,
  completed_at timestamptz not null default now()
);

create table if not exists public.exam_answers (
  attempt_id uuid not null references public.exam_attempts(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  selected_option smallint,
  is_correct boolean not null default false,
  primary key (attempt_id, question_id)
);

-- ---------- MISTAKES, ROADMAP, PROGRESS & GAMIFICATION ----------
create table if not exists public.error_notebook (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  question_id text not null,
  part smallint not null default 0,
  category text not null,
  prompt text not null,
  user_answer text,
  correct_answer text,
  explanation text,
  note text,
  understood boolean not null default false,
  occurrences int not null default 1,
  last_seen date not null default current_date
);

create table if not exists public.study_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  track_id text not null,
  target_score int not null,
  created_at timestamptz not null default now()
);

create table if not exists public.study_tasks (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.study_plans(id) on delete cascade,
  title text not null,
  category text not null,
  due_date date,
  completed boolean not null default false
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  module text not null,
  duration_sec int not null default 0,
  session_date date not null default current_date
);

create table if not exists public.user_progress (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  total_xp int not null default 0,
  current_streak int not null default 0,
  last_active_date date
);

create table if not exists public.achievements (
  id text primary key,
  title text not null,
  description text not null,
  xp_reward int not null default 0,
  category text not null
);

create table if not exists public.user_achievements (
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id text not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create table if not exists public.daily_challenges (
  challenge_date date primary key,
  payload jsonb not null
);

create table if not exists public.challenge_attempts (
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_date date not null references public.daily_challenges(challenge_date) on delete cascade,
  score int not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, challenge_date)
);

create table if not exists public.xp_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  idempotency_key text not null,
  amount int not null,
  reason text not null,
  created_at timestamptz not null default now(),
  unique (user_id, idempotency_key)
);

-- ---------- AI, REPORTS, ASSETS ----------
create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  provider text,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_usage_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  provider text not null,
  mode text not null,
  tokens_est int default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.content_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  target_type text not null,
  target_id text not null,
  reason text not null,
  status text not null default 'open' check (status in ('open', 'resolved')),
  created_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  bucket text not null,
  path text not null,
  mime_type text,
  license_info text,
  created_at timestamptz not null default now()
);

-- ---------- STUDY SPACE & MUSIC ----------
create table if not exists public.music_genres (
  id text primary key,
  name text not null
);

create table if not exists public.music_tracks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  artist text not null,
  genre_id text references public.music_genres(id) on delete set null,
  audio_url text,
  cover_url text,
  duration_sec int not null default 0,
  license_info text not null,
  attribution text,
  is_published boolean not null default true
);

create table if not exists public.music_playlists (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete cascade,
  title text not null,
  is_public boolean not null default false
);

create table if not exists public.music_playlist_items (
  playlist_id uuid not null references public.music_playlists(id) on delete cascade,
  track_id uuid not null references public.music_tracks(id) on delete cascade,
  primary key (playlist_id, track_id)
);

create table if not exists public.user_favorite_tracks (
  user_id uuid not null references public.profiles(id) on delete cascade,
  track_id uuid not null references public.music_tracks(id) on delete cascade,
  primary key (user_id, track_id)
);

create table if not exists public.user_music_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  volume numeric(3,2) not null default 0.40,
  repeat_mode text not null default 'all',
  shuffle boolean not null default false
);

create table if not exists public.ambient_sounds (
  id text primary key,
  name text not null,
  emoji text,
  audio_url text
);

create table if not exists public.ambient_presets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  mix jsonb not null
);

create table if not exists public.study_backgrounds (
  id text primary key,
  name text not null,
  mood text,
  image_url text,
  css_gradient text
);

create table if not exists public.pomodoro_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  minutes int not null,
  completed_at timestamptz not null default now()
);

create table if not exists public.user_todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  text text not null,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.motivational_quotes (
  id uuid primary key default gen_random_uuid(),
  text_vi text not null,
  author text not null
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  target text,
  metadata jsonb default '{}',
  created_at timestamptz not null default now()
);

-- ---------- INDEXES ----------
create index if not exists idx_vocab_topic on public.vocabulary(topic_id);
create index if not exists idx_user_vocab_due on public.user_vocabulary(user_id, due_date);
create index if not exists idx_questions_part on public.questions(part);
create index if not exists idx_dict_attempts_user on public.dictation_attempts(user_id, created_at desc);
create index if not exists idx_exam_attempts_user on public.exam_attempts(user_id, completed_at desc);
create index if not exists idx_mistakes_user on public.error_notebook(user_id, understood);

-- ---------- ROW LEVEL SECURITY ----------
alter table public.profiles enable row level security;
alter table public.user_settings enable row level security;
alter table public.user_goals enable row level security;
alter table public.user_vocabulary enable row level security;
alter table public.vocabulary_reviews enable row level security;
alter table public.dictation_attempts enable row level security;
alter table public.exam_attempts enable row level security;
alter table public.error_notebook enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;
alter table public.xp_transactions enable row level security;
alter table public.user_todos enable row level security;
alter table public.ambient_presets enable row level security;
alter table public.pomodoro_sessions enable row level security;
alter table public.content_reports enable row level security;
alter table public.audit_logs enable row level security;

create policy "profiles_self_or_admin" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "profiles_update_self" on public.profiles
  for update using (auth.uid() = id);

create policy "settings_owner" on public.user_settings for all using (auth.uid() = user_id);
create policy "goals_owner" on public.user_goals for all using (auth.uid() = user_id);
create policy "user_vocab_owner" on public.user_vocabulary for all using (auth.uid() = user_id);
create policy "vocab_reviews_owner" on public.vocabulary_reviews for all using (auth.uid() = user_id);
create policy "dict_attempts_owner" on public.dictation_attempts for all using (auth.uid() = user_id);
create policy "exam_attempts_owner" on public.exam_attempts for all using (auth.uid() = user_id);
create policy "mistakes_owner" on public.error_notebook for all using (auth.uid() = user_id);
create policy "ai_conv_owner" on public.ai_conversations for all using (auth.uid() = user_id);
create policy "ai_msg_owner" on public.ai_messages for all using (
  exists (select 1 from public.ai_conversations c where c.id = conversation_id and c.user_id = auth.uid())
);
create policy "xp_owner" on public.xp_transactions for all using (auth.uid() = user_id);
create policy "todos_owner" on public.user_todos for all using (auth.uid() = user_id);
create policy "presets_owner" on public.ambient_presets for all using (auth.uid() = user_id);
create policy "pomo_owner" on public.pomodoro_sessions for all using (auth.uid() = user_id);
create policy "reports_insert_auth" on public.content_reports for insert with check (auth.uid() is not null);
create policy "reports_admin_all" on public.content_reports for select using (public.is_admin());
create policy "audit_admin_read" on public.audit_logs for select using (public.is_admin());

-- Auto-create profile + default user role on Supabase Auth signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
declare
  default_role_id smallint;
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, coalesce(new.email, ''), coalesce(new.raw_user_meta_data->>'name', 'Học viên Dương'));

  select id into default_role_id from public.roles where name = 'user';
  if default_role_id is not null then
    insert into public.user_roles (user_id, role_id) values (new.id, default_role_id);
  end if;

  insert into public.user_settings (user_id) values (new.id);
  insert into public.user_goals (user_id) values (new.id);
  insert into public.user_progress (user_id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
