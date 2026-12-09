alter table public.products
  add column if not exists price_min numeric,
  add column if not exists price_max numeric;

update public.products
set
  price_min = coalesce(price_min, price),
  price_max = coalesce(price_max, price)
where price_min is null
   or price_max is null;

alter table public.products
  alter column price_min set not null,
  alter column price_max set not null;

alter table public.products
  drop constraint if exists products_price_range_check;

alter table public.products
  add constraint products_price_range_check
  check (price_min <= price_max);
