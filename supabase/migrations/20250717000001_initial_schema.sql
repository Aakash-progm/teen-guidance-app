-- Core profiles extending auth.users

create type public.user_role as enum ('teen', 'parent');
create type public.age_band as enum ('10-12', '13-15', '16-17', '18+');
create type public.link_status as enum ('pending', 'active', 'revoked');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role public.user_role not null,
  display_name text not null,
  onboarding_complete boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.teen_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  age_band public.age_band not null,
  birth_year int,
  requires_parent_link boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.parent_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.parent_teen_links (
  id uuid primary key default gen_random_uuid(),
  parent_user_id uuid not null references public.profiles(id) on delete cascade,
  teen_user_id uuid references public.profiles(id) on delete cascade,
  status public.link_status not null default 'pending',
  invite_code text unique,
  linked_at timestamptz,
  created_at timestamptz not null default now(),
  unique (parent_user_id, teen_user_id)
);

create table public.path_progress (
  id uuid primary key default gen_random_uuid(),
  teen_user_id uuid not null references public.teen_profiles(user_id) on delete cascade,
  path_id text not null,
  step_index int not null default 0,
  completed boolean not null default false,
  shared_with_parent boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (teen_user_id, path_id)
);

create table public.chat_sessions (
  id uuid primary key default gen_random_uuid(),
  teen_user_id uuid not null references public.teen_profiles(user_id) on delete cascade,
  flagged boolean not null default false,
  crisis_detected boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.flagged_chat_logs (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.chat_sessions(id) on delete cascade,
  message_excerpt text not null,
  created_at timestamptz not null default now()
);

create index idx_parent_teen_links_parent on public.parent_teen_links(parent_user_id);
create index idx_parent_teen_links_teen on public.parent_teen_links(teen_user_id);
create index idx_parent_teen_links_code on public.parent_teen_links(invite_code);
create index idx_path_progress_teen on public.path_progress(teen_user_id);

alter table public.profiles enable row level security;
alter table public.teen_profiles enable row level security;
alter table public.parent_profiles enable row level security;
alter table public.parent_teen_links enable row level security;
alter table public.path_progress enable row level security;
alter table public.chat_sessions enable row level security;
alter table public.flagged_chat_logs enable row level security;

-- Profiles: users read/update own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Teen profiles
create policy "Teens manage own teen profile"
  on public.teen_profiles for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Linked parents view teen profile basics"
  on public.teen_profiles for select
  using (
    exists (
      select 1 from public.parent_teen_links
      where parent_user_id = auth.uid()
        and teen_user_id = teen_profiles.user_id
        and status = 'active'
    )
  );

-- Parent profiles
create policy "Parents manage own parent profile"
  on public.parent_profiles for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Parent-teen links
create policy "Participants view their links"
  on public.parent_teen_links for select
  using (auth.uid() = parent_user_id or auth.uid() = teen_user_id);

create policy "Parents create invite links"
  on public.parent_teen_links for insert
  with check (auth.uid() = parent_user_id);

create policy "Participants update their links"
  on public.parent_teen_links for update
  using (auth.uid() = parent_user_id or auth.uid() = teen_user_id);

-- Path progress: teens full access; parents only shared rows
create policy "Teens manage own path progress"
  on public.path_progress for all
  using (auth.uid() = teen_user_id)
  with check (auth.uid() = teen_user_id);

create policy "Parents view shared path progress"
  on public.path_progress for select
  using (
    shared_with_parent = true
    and exists (
      select 1 from public.parent_teen_links
      where parent_user_id = auth.uid()
        and teen_user_id = path_progress.teen_user_id
        and status = 'active'
    )
  );

-- Chat sessions: teens only; parents cannot access
create policy "Teens manage own chat sessions"
  on public.chat_sessions for all
  using (auth.uid() = teen_user_id)
  with check (auth.uid() = teen_user_id);

create policy "Service role manages flagged logs"
  on public.flagged_chat_logs for all
  using (auth.role() = 'service_role');

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger path_progress_updated_at
  before update on public.path_progress
  for each row execute function public.set_updated_at();
