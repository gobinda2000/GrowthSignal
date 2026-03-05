create table if not exists public.brands (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamp with time zone default now()
);
