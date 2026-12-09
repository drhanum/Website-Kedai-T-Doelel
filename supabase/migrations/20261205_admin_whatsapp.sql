create table if not exists public.admin_whitelist (
  phone text primary key,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.admin_whitelist enable row level security;

insert into public.admin_whitelist (phone, email)
values ('6289503556984', 'dwirianihanum01@gmail.com')
on conflict (phone) do update set email = excluded.email;
