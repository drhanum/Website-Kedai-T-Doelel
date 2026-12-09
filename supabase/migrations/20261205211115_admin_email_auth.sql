create table if not exists public.admin_whitelist (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.admin_whitelist enable row level security;

grant select on table public.admin_whitelist to service_role;

alter table public.admin_whitelist
  drop constraint if exists admin_whitelist_pkey;

alter table public.admin_whitelist
  drop constraint if exists admin_whitelist_email_key;

alter table public.admin_whitelist
  drop column if exists phone;

alter table public.admin_whitelist
  alter column email set not null;

alter table public.admin_whitelist
  add constraint admin_whitelist_pkey primary key (email);

insert into public.admin_whitelist (email)
values ('hyenums@gmail.com')
on conflict (email) do nothing;

create or replace function public.is_store_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_whitelist
    where lower(email) = lower((select auth.jwt() ->> 'email'))
  );
$$;

revoke all on function public.is_store_admin() from public;
grant execute on function public.is_store_admin() to authenticated;

drop policy if exists "User login dapat mengelola produk" on public.products;
drop policy if exists "Admin whitelist dapat mengelola produk" on public.products;

create policy "Admin whitelist dapat mengelola produk"
on public.products
for all
to authenticated
using (public.is_store_admin())
with check (public.is_store_admin());

grant select on table public.products to anon, authenticated;
grant insert, update, delete on table public.products to authenticated;

drop policy if exists "User login dapat upload gambar" on storage.objects;
drop policy if exists "User login dapat hapus gambar" on storage.objects;
drop policy if exists "Admin dapat upload gambar produk" on storage.objects;
drop policy if exists "Admin dapat mengubah gambar produk" on storage.objects;
drop policy if exists "Admin dapat menghapus gambar produk" on storage.objects;

create policy "Admin dapat upload gambar produk"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'product-images'
  and public.is_store_admin()
);

create policy "Admin dapat mengubah gambar produk"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'product-images'
  and public.is_store_admin()
)
with check (
  bucket_id = 'product-images'
  and public.is_store_admin()
);

create policy "Admin dapat menghapus gambar produk"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'product-images'
  and public.is_store_admin()
);
