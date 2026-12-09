alter table public.products
  alter column price_min drop not null,
  alter column price_max drop not null;
