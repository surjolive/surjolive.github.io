create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;

drop policy if exists "Admins can read their own enabled membership"
  on public.admin_users;
create policy "Admins can read their own enabled membership"
  on public.admin_users
  for select
  to authenticated
  using ((select auth.uid()) = user_id and enabled = true);

-- After creating the user in Supabase Authentication, add them by email:
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'admin@example.com'
-- on conflict (user_id) do update set enabled = true;