create table if not exists public.special_moments (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date not null,
  location text,
  description text,
  image_url text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.special_moments enable row level security;

grant select on table public.special_moments to anon, authenticated;
grant insert, update, delete on table public.special_moments to authenticated;

drop policy if exists "Semua orang dapat melihat momen aktif" on public.special_moments;
create policy "Semua orang dapat melihat momen aktif"
on public.special_moments
for select
to anon, authenticated
using (is_active = true);

drop policy if exists "Admin whitelist dapat mengelola momen" on public.special_moments;
create policy "Admin whitelist dapat mengelola momen"
on public.special_moments
for all
to authenticated
using (public.is_store_admin())
with check (public.is_store_admin());

create index if not exists special_moments_event_date_idx
on public.special_moments (event_date desc, created_at desc);
