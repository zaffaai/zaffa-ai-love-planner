-- Enable required extensions (pgcrypto usually enabled by default)
create extension if not exists pgcrypto;

-- Utility function: update updated_at
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- PROFILES TABLE: stores user profile info and completion flag
create table if not exists public.profiles (
  id uuid not null primary key references auth.users(id) on delete cascade,
  full_name text,
  city text,
  wedding_date date,
  is_profile_complete boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Profiles policies
-- Viewable by everyone (name may appear on public wishlists)
create policy if not exists "Profiles are viewable by everyone"
  on public.profiles for select
  using (true);

-- Users can insert their own profile
create policy if not exists "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Users can update their own profile
create policy if not exists "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Trigger for updated_at
create or replace trigger update_profiles_updated_at
before update on public.profiles
for each row execute function public.update_updated_at_column();

-- WISHLISTS TABLE
create or replace function public.generate_wishlist_public_id()
returns text language sql as $$
  select 'WED-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
$$;

create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null default 'Wishlist',
  public_id text unique not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists idx_wishlists_public_id on public.wishlists (public_id);

alter table public.wishlists enable row level security;

-- RLS: Public can view wishlists (public view by public_id)
create policy if not exists "Anyone can view wishlists"
  on public.wishlists for select
  using (true);

-- Owner controls their list
create policy if not exists "Owners can insert wishlists"
  on public.wishlists for insert
  with check (auth.uid() = owner_id);

create policy if not exists "Owners can update wishlists"
  on public.wishlists for update
  using (auth.uid() = owner_id);

create policy if not exists "Owners can delete wishlists"
  on public.wishlists for delete
  using (auth.uid() = owner_id);

-- Auto set public_id on insert if missing
create or replace function public.set_wishlist_public_id()
returns trigger as $$
begin
  if new.public_id is null then
    new.public_id := public.generate_wishlist_public_id();
  end if;
  return new;
end;
$$ language plpgsql;

create or replace trigger set_wishlist_public_id_before_insert
before insert on public.wishlists
for each row execute function public.set_wishlist_public_id();

-- Trigger for updated_at
create or replace trigger update_wishlists_updated_at
before update on public.wishlists
for each row execute function public.update_updated_at_column();

-- Optional: table for reporting vendors (lightweight)
create table if not exists public.vendor_reports (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  user_id uuid null references auth.users(id),
  reporter_type text not null default 'user', -- 'user' or 'guest'
  reason text not null,
  details text,
  created_at timestamptz not null default now()
);

alter table public.vendor_reports enable row level security;

-- Allow anyone (including guests) to submit a report
create policy if not exists "Anyone can create a vendor report"
  on public.vendor_reports for insert
  with check (true);

-- Users can view their own reports; guests cannot view any
create policy if not exists "Users can view their own reports"
  on public.vendor_reports for select
  using (auth.uid() is not null and auth.uid() = user_id);
