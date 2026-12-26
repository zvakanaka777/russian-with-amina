-- =====================================================================
--  Russian with Amina — database setup for Supabase
--  Run this ONCE: Supabase → SQL Editor → New query → paste → Run.
--
--  Security model
--  • Every table has Row Level Security (RLS) switched on: by default
--    nobody can read or write anything.
--  • A student can read and change ONLY their own progress and name.
--  • A student can NOT change their role, read other students,
--    or see invite codes.
--  • Only the teacher can create invite codes and see students.
--  • Nobody can create an account without a valid invite code: the check
--    runs inside the database, so it can't be skipped from the browser.
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

-- ---------- tables ----------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 60),
  role         text not null default 'student' check (role in ('student', 'teacher')),
  created_at   timestamptz not null default now()
);

create table if not exists public.invites (
  code       text primary key,
  created_by uuid references auth.users(id) on delete set null,
  note       text not null default '' check (char_length(note) <= 80),
  max_uses   int  not null default 1 check (max_uses between 1 and 100),
  uses       int  not null default 0,
  expires_at timestamptz not null default now() + interval '14 days',
  created_at timestamptz not null default now()
);

create table if not exists public.progress (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint progress_not_too_big check (pg_column_size(data) < 500000)
);

-- new projects don't give signed-in users table access automatically — grant only what's needed
grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update on public.progress to authenticated;
grant select, delete on public.invites to authenticated;

alter table public.profiles enable row level security;
alter table public.invites  enable row level security;
alter table public.progress enable row level security;

-- ---------- helper: is the current user the teacher? (private schema = not callable through the API) ----------
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;
create or replace function private.is_teacher()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'teacher');
$$;
revoke execute on function private.is_teacher() from public, anon;
grant  execute on function private.is_teacher() to authenticated;

-- ---------- policies: profiles ----------
drop policy if exists "read own profile or teacher" on public.profiles;
create policy "read own profile or teacher" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select private.is_teacher()));

drop policy if exists "update own profile" on public.profiles;
create policy "update own profile" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- students may change only their name — never their role
revoke insert, update, delete on public.profiles from anon, authenticated;
grant  update (display_name) on public.profiles to authenticated;

-- ---------- policies: progress ----------
drop policy if exists "read own progress or teacher" on public.progress;
create policy "read own progress or teacher" on public.progress
  for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_teacher()));

drop policy if exists "insert own progress" on public.progress;
create policy "insert own progress" on public.progress
  for insert to authenticated with check (user_id = (select auth.uid()));

drop policy if exists "update own progress" on public.progress;
create policy "update own progress" on public.progress
  for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

revoke delete on public.progress from anon, authenticated;
revoke all on public.progress from anon;

-- ---------- policies: invites (teacher only) ----------
drop policy if exists "teacher reads invites" on public.invites;
create policy "teacher reads invites" on public.invites
  for select to authenticated using ((select private.is_teacher()));

drop policy if exists "teacher deletes invites" on public.invites;
create policy "teacher deletes invites" on public.invites
  for delete to authenticated using ((select private.is_teacher()));

revoke all on public.invites from anon;
revoke insert, update on public.invites from authenticated;

-- ---------- sign-up check: a new account needs a valid invite code ----------
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_code text := upper(trim(coalesce(new.raw_user_meta_data ->> 'invite_code', '')));
  v_inv  public.invites%rowtype;
begin
  select * into v_inv from public.invites where code = v_code for update;
  if not found or v_inv.uses >= v_inv.max_uses or v_inv.expires_at < now() then
    raise exception 'INVALID_INVITE_CODE';
  end if;
  update public.invites set uses = uses + 1 where code = v_code;
  insert into public.profiles (id, display_name)
    values (new.id, left(trim(coalesce(new.raw_user_meta_data ->> 'name', '')), 60));
  insert into public.progress (user_id) values (new.id);
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- teacher tools ----------
-- create a new invite code (teacher only)
create or replace function public.create_invite(p_uses int default 1, p_days int default 14, p_note text default '')
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_code text;
  v_raw  text;
begin
  if not private.is_teacher() then raise exception 'NOT_ALLOWED'; end if;
  if p_uses < 1 or p_uses > 100 or p_days < 1 or p_days > 90 then raise exception 'BAD_VALUES'; end if;
  loop
    v_raw  := upper(encode(extensions.gen_random_bytes(6), 'hex'));
    v_code := 'RWA-' || substr(v_raw, 1, 4) || '-' || substr(v_raw, 5, 4) || '-' || substr(v_raw, 9, 4);
    exit when not exists (select 1 from public.invites where code = v_code);
  end loop;
  insert into public.invites (code, created_by, note, max_uses, expires_at)
    values (v_code, auth.uid(), left(coalesce(p_note, ''), 80), p_uses, now() + make_interval(days => p_days));
  return v_code;
end;
$$;
revoke execute on function public.create_invite(int, int, text) from public, anon;
grant  execute on function public.create_invite(int, int, text) to authenticated;

-- list students with their progress (teacher only)
create or replace function public.teacher_students()
returns table (id uuid, display_name text, email text, joined timestamptz, last_sign_in timestamptz, updated_at timestamptz, data jsonb)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not private.is_teacher() then raise exception 'NOT_ALLOWED'; end if;
  return query
    select p.id, p.display_name, u.email::text, p.created_at, u.last_sign_in_at, g.updated_at, g.data
    from public.profiles p
    join auth.users u on u.id = p.id
    left join public.progress g on g.user_id = p.id
    where p.role = 'student'
    order by p.created_at desc;
end;
$$;
revoke execute on function public.teacher_students() from public, anon;
grant  execute on function public.teacher_students() to authenticated;

-- =====================================================================
--  FIRST TEACHER ACCOUNT (done once, already done for this project)
--  1. Create a one-time code:
--       insert into public.invites (code, note) values ('TEACHER-' || upper(encode(extensions.gen_random_bytes(4), 'hex')), 'teacher') returning code;
--  2. Sign up on the site with that code.
--  3. Make the account the teacher:
--       update public.profiles set role = 'teacher' where id = (select id from auth.users where email = 'your-email@example.com');
-- =====================================================================

-- ===== Write & Speak: student work for the teacher (text + voice) — applied 2026-12-26 =====
create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('text','audio')),
  ref text not null default '' check (length(ref) <= 80),
  prompt text not null default '' check (length(prompt) <= 600),
  body text not null default '' check (length(body) <= 6000),
  audio_path text check (audio_path is null or length(audio_path) <= 200),
  created_at timestamptz not null default now(),
  reply text check (reply is null or length(reply) <= 4000),
  replied_at timestamptz,
  seen boolean not null default false
);
create index submissions_student_idx on public.submissions(student_id, created_at desc);
alter table public.submissions enable row level security;
create policy "sub: student reads own" on public.submissions for select to authenticated using (student_id = (select auth.uid()));
create policy "sub: teacher reads all" on public.submissions for select to authenticated using ((select private.is_teacher()));
create policy "sub: student inserts own" on public.submissions for insert to authenticated
  with check (student_id = (select auth.uid()) and reply is null and replied_at is null and seen = false
    and (audio_path is null or audio_path like (select auth.uid())::text || '/%'));
create policy "sub: student deletes own unreplied" on public.submissions for delete to authenticated using (student_id = (select auth.uid()) and reply is null);
create policy "sub: teacher deletes" on public.submissions for delete to authenticated using ((select private.is_teacher()));
grant select, insert, delete on public.submissions to authenticated;
-- functions teacher_reply_submission(p_id, p_reply) and mark_submissions_seen() are security definer (teacher check inside)
-- storage bucket "voice" (private, 5 MB, audio types); each student writes only to the folder named by their user id; teacher reads all

-- ===== Dec 2026: open sign-up with a 7-day trial (applied as migration open_signup_with_trial) =====
-- profiles: access ('trial'|'full'), trial_ends, signup_info (goal/source/minutes/level), news_ok
-- handle_new_user(): no code → trial 7 days; valid invite code → full access
-- teacher_students() also returns access, trial_ends, signup_info, news_ok
-- teacher_set_access(p_id, p_access, p_days): teacher only
-- access_requests(student_id pk, created_at): a student whose trial ended asks to continue; teacher sees and deletes; teacher_set_access() clears it
