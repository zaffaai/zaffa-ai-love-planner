-- Harden functions: set search_path and security definer
create or replace function public.update_updated_at_column()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.generate_wishlist_public_id()
returns text
language sql
security definer
set search_path = public
as $$
  select 'WED-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
$$;

create or replace function public.set_wishlist_public_id()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.public_id is null then
    new.public_id := public.generate_wishlist_public_id();
  end if;
  return new;
end;
$$;

-- Enable RLS on existing tables and add minimal policies
alter table public.vendors enable row level security;
create policy if not exists "Anyone can view vendors"
  on public.vendors for select using (true);

alter table public.vendor_suggestions enable row level security;
create policy if not exists "Anyone can insert vendor suggestions"
  on public.vendor_suggestions for insert with check (true);
-- (Optional) Keep suggestions non-readable publicly to avoid spam exposure
