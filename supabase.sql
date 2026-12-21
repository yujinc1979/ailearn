-- =====================================================================
-- 나만의 AI 학습 사이트 — Supabase 테이블
-- 사용법: Supabase 대시보드 → SQL Editor → 이 파일 내용을 붙여넣고 Run
-- 여러 번 실행해도 안전하도록 IF NOT EXISTS / DROP POLICY IF EXISTS 를 썼어요.
--
-- 저장하는 정보 (기획서 v2 기준)
--   profiles      나의 프로필 · 경험치(XP)
--   records       배움 기록 (6개 분야: 독서·콘텐츠·외국어·코딩·자격증·취미)
--                 + AI 요약 · 핵심 개념 · 적용할 점 · 확인 문제
--   review_states 문제별 복습 상태 (1·3·7일 간격 반복)
--   goals         학습 목표와 주차별 계획(로드맵)
--   study_logs    날짜별 학습 시간 (연속 학습일 · 학습 달력 · 분야별 통계)
--
-- 보안: 모든 테이블에 RLS(행 수준 보안)를 켜서
--       로그인한 본인(auth.uid())의 데이터만 읽고 쓸 수 있어요.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1. 프로필 · 경험치
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  user_id      uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  display_name text,
  xp           integer not null default 0 check (xp >= 0),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 2. 배움 기록
-- ---------------------------------------------------------------------
create table if not exists public.records (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  area        text not null check (area in ('book', 'content', 'lang', 'code', 'cert', 'hobby')),
  title       text not null check (char_length(title) between 1 and 200),
  author      text,                                   -- 저자 · 출처 · 강사 등
  status      text not null default '진행 중' check (status in ('진행 중', '읽는 중', '완료')),
  rating      smallint not null default 0 check (rating between 0 and 5),
  tags        text[] not null default '{}',
  memo        text,                                   -- 나의 기록(밑줄 · 생각)
  summary     text[] not null default '{}',           -- AI 3줄 요약
  concepts    text[] not null default '{}',           -- AI 핵심 개념
  apply_note  text,                                   -- AI 오늘 해 볼 것
  examples    text[] not null default '{}',           -- 외국어 예문
  code        text,                                   -- 코딩 실습 코드
  checklist   jsonb not null default '[]'::jsonb,     -- 취미 연습 체크리스트 [{ "t": "...", "done": false }]
  exam_date   date,                                   -- 자격증 시험일(D-day)
  quiz        jsonb not null default '[]'::jsonb,     -- 확인 문제 [{ "q", "choices": [], "answer": 0, "explain" }]
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists records_user_created_idx on public.records (user_id, created_at desc);
create index if not exists records_user_area_idx    on public.records (user_id, area);

-- ---------------------------------------------------------------------
-- 3. 복습 상태 (문제 1개 = 카드 1장)
--    card_index 는 records.quiz 배열에서의 순서(0부터)
-- ---------------------------------------------------------------------
create table if not exists public.review_states (
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  record_id    uuid not null references public.records (id) on delete cascade,
  card_index   smallint not null check (card_index >= 0),
  step         smallint not null default -1 check (step between -1 and 2),  -- -1: 처음/틀림, 0→1일, 1→3일, 2→7일
  due_on       date not null default current_date,
  last_correct boolean,
  reviewed_at  timestamptz not null default now(),
  primary key (user_id, record_id, card_index)
);
create index if not exists review_states_due_idx on public.review_states (user_id, due_on);

-- ---------------------------------------------------------------------
-- 4. 목표 · 로드맵
-- ---------------------------------------------------------------------
create table if not exists public.goals (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  area       text not null check (area in ('book', 'content', 'lang', 'code', 'cert', 'hobby')),
  title      text not null check (char_length(title) between 1 and 200),
  due_on     date,
  steps      jsonb not null default '[]'::jsonb,      -- [{ "w": "1주", "t": "할 일", "done": false }]
  created_at timestamptz not null default now()
);
create index if not exists goals_user_idx on public.goals (user_id, created_at);

-- ---------------------------------------------------------------------
-- 5. 학습 시간 기록
-- ---------------------------------------------------------------------
create table if not exists public.study_logs (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  studied_on date not null default current_date,
  area       text not null check (area in ('book', 'content', 'lang', 'code', 'cert', 'hobby')),
  minutes    integer not null check (minutes between 1 and 1440),
  record_id  uuid references public.records (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists study_logs_user_day_idx on public.study_logs (user_id, studied_on);

-- ---------------------------------------------------------------------
-- updated_at 자동 갱신
-- ---------------------------------------------------------------------
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists records_touch on public.records;
create trigger records_touch before update on public.records
  for each row execute function public.touch_updated_at();

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------
-- 회원가입하면 프로필 자동 생성
-- ---------------------------------------------------------------------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (user_id, display_name)
  values (new.id, split_part(new.email, '@', 1))
  on conflict (user_id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------
-- RLS: 본인 데이터만
-- ---------------------------------------------------------------------
alter table public.profiles      enable row level security;
alter table public.records       enable row level security;
alter table public.review_states enable row level security;
alter table public.goals         enable row level security;
alter table public.study_logs    enable row level security;

do $$
declare t text;
begin
  foreach t in array array['profiles', 'records', 'review_states', 'goals', 'study_logs'] loop
    execute format('drop policy if exists "own rows - select" on public.%I', t);
    execute format('drop policy if exists "own rows - insert" on public.%I', t);
    execute format('drop policy if exists "own rows - update" on public.%I', t);
    execute format('drop policy if exists "own rows - delete" on public.%I', t);
    execute format('create policy "own rows - select" on public.%I for select to authenticated using ((select auth.uid()) = user_id)', t);
    execute format('create policy "own rows - insert" on public.%I for insert to authenticated with check ((select auth.uid()) = user_id)', t);
    execute format('create policy "own rows - update" on public.%I for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t);
    execute format('create policy "own rows - delete" on public.%I for delete to authenticated using ((select auth.uid()) = user_id)', t);
  end loop;
end $$;

-- 다른 사람의 기록(record_id)에 복습 상태나 학습 시간을 붙이지 못하게 막기
drop policy if exists "own rows - insert" on public.review_states;
create policy "own rows - insert" on public.review_states for insert to authenticated
  with check ((select auth.uid()) = user_id
              and exists (select 1 from public.records r where r.id = record_id and r.user_id = (select auth.uid())));
drop policy if exists "own rows - update" on public.review_states;
create policy "own rows - update" on public.review_states for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id
              and exists (select 1 from public.records r where r.id = record_id and r.user_id = (select auth.uid())));

drop policy if exists "own rows - insert" on public.study_logs;
create policy "own rows - insert" on public.study_logs for insert to authenticated
  with check ((select auth.uid()) = user_id
              and (record_id is null or exists (select 1 from public.records r where r.id = record_id and r.user_id = (select auth.uid()))));

grant select, insert, update, delete on public.profiles, public.records, public.review_states, public.goals, public.study_logs to authenticated;
