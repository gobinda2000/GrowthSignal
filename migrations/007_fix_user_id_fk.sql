-- Fix: brands and categories reference auth.users directly
-- so inserts work without requiring a profiles row.

alter table public.brands
  drop constraint if exists brands_user_id_fkey;

alter table public.brands
  add constraint brands_user_id_fkey
  foreign key (user_id) references auth.users(id) on delete cascade;

alter table public.categories
  drop constraint if exists categories_user_id_fkey;

alter table public.categories
  add constraint categories_user_id_fkey
  foreign key (user_id) references auth.users(id) on delete cascade;
