create policy "Profiles are self readable" on public.profiles
  for select
  using (id = auth.uid());

create policy "Profiles are self insertable" on public.profiles
  for insert
  with check (id = auth.uid());

create policy "Profiles are self updatable" on public.profiles
  for update
  using (id = auth.uid())
  with check (id = auth.uid());

create policy "Profiles are self deletable" on public.profiles
  for delete
  using (id = auth.uid());

create policy "Brands are user scoped" on public.brands
  for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "Categories are user scoped" on public.categories
  for all
  using (user_id = auth.uid())
  with check (user_id = auth.uid());
