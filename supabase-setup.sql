create table public.waitlist (
  email text primary key check (email = lower(email) and length(email) <= 200 and email like '%_@_%'),
  created_at timestamptz default now()
);
create table public.plans (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  plan jsonb not null,
  created_at timestamptz default now()
);
create table public.backups (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz default now()
);

alter table public.waitlist enable row level security;
alter table public.plans enable row level security;
alter table public.backups enable row level security;

-- Visitors can join the waitlist but cannot read it
create policy "join waitlist" on public.waitlist for insert to anon, authenticated with check (true);
-- Signed-in users can only touch their own rows
create policy "own plans" on public.plans for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own backup" on public.backups for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant insert on public.waitlist to anon, authenticated;
grant select, insert, update, delete on public.plans, public.backups to authenticated;
