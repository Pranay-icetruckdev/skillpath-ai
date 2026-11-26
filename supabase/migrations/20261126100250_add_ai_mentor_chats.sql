-- Migration: Add AI Mentor saved chat sessions and messages
-- Run on project: skill-path.ai (org: roadmaps.ai)

create table if not exists public.mentor_sessions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  roadmap_id text null,
  title text not null default 'New Mentor Session',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mentor_messages (
  id bigint generated always as identity primary key,
  session_id bigint not null references public.mentor_sessions (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null default '',
  card_type text null check (card_type in ('roadmap_summary', 'quiz')),
  card_data jsonb null,
  created_at timestamptz not null default now()
);

-- Indexes for RLS and query performance
create index if not exists mentor_sessions_user_updated_idx
  on public.mentor_sessions (user_id, updated_at desc);

create index if not exists mentor_messages_session_created_idx
  on public.mentor_messages (session_id, created_at asc);

create index if not exists mentor_messages_user_id_idx
  on public.mentor_messages (user_id);

-- Row Level Security
alter table public.mentor_sessions enable row level security;
alter table public.mentor_messages enable row level security;

-- Grant Data API access to authenticated users (RLS still enforces row ownership)
grant select, insert, update, delete on public.mentor_sessions to authenticated;
grant select, insert, update, delete on public.mentor_messages to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- Policies for mentor_sessions
create policy "mentor_sessions_select_own"
  on public.mentor_sessions
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "mentor_sessions_insert_own"
  on public.mentor_sessions
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "mentor_sessions_update_own"
  on public.mentor_sessions
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "mentor_sessions_delete_own"
  on public.mentor_sessions
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Policies for mentor_messages
create policy "mentor_messages_select_own"
  on public.mentor_messages
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "mentor_messages_insert_own"
  on public.mentor_messages
  for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1
      from public.mentor_sessions s
      where s.id = session_id
        and s.user_id = (select auth.uid())
    )
  );

create policy "mentor_messages_update_own"
  on public.mentor_messages
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "mentor_messages_delete_own"
  on public.mentor_messages
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
