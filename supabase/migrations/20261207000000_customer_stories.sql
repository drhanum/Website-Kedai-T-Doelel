create table if not exists public.customer_stories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  story text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint customer_stories_name_length
    check (char_length(btrim(name)) between 1 and 80),
  constraint customer_stories_story_length
    check (char_length(btrim(story)) between 10 and 1000)
);

alter table public.customer_stories enable row level security;

revoke all on table public.customer_stories from anon, authenticated;
grant select on table public.customer_stories to anon, authenticated;
grant insert (name, story) on table public.customer_stories to anon;
grant insert, update, delete on table public.customer_stories to authenticated;

drop policy if exists "Publik dapat melihat cerita aktif" on public.customer_stories;
create policy "Publik dapat melihat cerita aktif"
on public.customer_stories
for select
to anon, authenticated
using (is_active = true);

drop policy if exists "Admin dapat melihat semua cerita pelanggan" on public.customer_stories;
create policy "Admin dapat melihat semua cerita pelanggan"
on public.customer_stories
for select
to authenticated
using (public.is_store_admin());

drop policy if exists "Pengunjung dapat mengirim cerita" on public.customer_stories;
create policy "Pengunjung dapat mengirim cerita"
on public.customer_stories
for insert
to anon
with check (is_active = true);

drop policy if exists "Admin whitelist dapat mengelola cerita pelanggan" on public.customer_stories;
create policy "Admin whitelist dapat mengelola cerita pelanggan"
on public.customer_stories
for all
to authenticated
using (public.is_store_admin())
with check (public.is_store_admin());

create index if not exists customer_stories_created_at_idx
on public.customer_stories (created_at desc)
where is_active = true;
