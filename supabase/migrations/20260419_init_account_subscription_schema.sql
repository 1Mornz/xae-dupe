create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  full_name text,
  phone text,
  marina_name text,
  boat_name text,
  boat_length_feet integer,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.subscription_plans (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  price_cents integer not null check (price_cents >= 0),
  billing_interval text not null check (billing_interval in ('monthly', 'quarterly', 'annual')),
  visits_per_interval integer not null default 1 check (visits_per_interval > 0),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.customer_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan_id uuid references public.subscription_plans(id) on delete set null,
  status text not null default 'trialing' check (status in ('trialing', 'active', 'past_due', 'paused', 'canceled')),
  billing_email text,
  next_billing_at timestamptz,
  cancel_at_period_end boolean not null default false,
  canceled_at timestamptz,
  started_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.service_visits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  subscription_id uuid references public.customer_subscriptions(id) on delete set null,
  visit_date date not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'completed', 'canceled')),
  service_window text,
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists customer_subscriptions_user_id_idx
  on public.customer_subscriptions(user_id);

create index if not exists service_visits_user_id_idx
  on public.service_visits(user_id, visit_date desc);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do update
  set email = excluded.email,
      updated_at = timezone('utc', now());

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

drop trigger if exists subscription_plans_set_updated_at on public.subscription_plans;
create trigger subscription_plans_set_updated_at
before update on public.subscription_plans
for each row
execute function public.set_updated_at();

drop trigger if exists customer_subscriptions_set_updated_at on public.customer_subscriptions;
create trigger customer_subscriptions_set_updated_at
before update on public.customer_subscriptions
for each row
execute function public.set_updated_at();

drop trigger if exists service_visits_set_updated_at on public.service_visits;
create trigger service_visits_set_updated_at
before update on public.service_visits
for each row
execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.subscription_plans enable row level security;
alter table public.customer_subscriptions enable row level security;
alter table public.service_visits enable row level security;

drop policy if exists "Profiles are viewable by owner" on public.profiles;
create policy "Profiles are viewable by owner"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "Profiles are updatable by owner" on public.profiles;
create policy "Profiles are updatable by owner"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Profiles are insertable by owner" on public.profiles;
create policy "Profiles are insertable by owner"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "Subscription plans are readable by authenticated users" on public.subscription_plans;
create policy "Subscription plans are readable by authenticated users"
  on public.subscription_plans
  for select
  to authenticated
  using (true);

drop policy if exists "Customer subscriptions are viewable by owner" on public.customer_subscriptions;
create policy "Customer subscriptions are viewable by owner"
  on public.customer_subscriptions
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Customer subscriptions are insertable by owner" on public.customer_subscriptions;
create policy "Customer subscriptions are insertable by owner"
  on public.customer_subscriptions
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Customer subscriptions are updatable by owner" on public.customer_subscriptions;
create policy "Customer subscriptions are updatable by owner"
  on public.customer_subscriptions
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Service visits are viewable by owner" on public.service_visits;
create policy "Service visits are viewable by owner"
  on public.service_visits
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Service visits are insertable by owner" on public.service_visits;
create policy "Service visits are insertable by owner"
  on public.service_visits
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Service visits are updatable by owner" on public.service_visits;
create policy "Service visits are updatable by owner"
  on public.service_visits
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

insert into public.subscription_plans (slug, name, description, price_cents, billing_interval, visits_per_interval)
values
  ('harbor-refresh', 'Harbor Refresh', 'Monthly wash and mold-prevention upkeep.', 24900, 'monthly', 1),
  ('captains-choice', 'Captain''s Choice', 'Twice-monthly detailing support for active boat owners.', 45900, 'monthly', 2),
  ('seasonal-protection', 'Seasonal Protection', 'Quarterly deep-clean and finish protection package.', 69900, 'quarterly', 1)
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    price_cents = excluded.price_cents,
    billing_interval = excluded.billing_interval,
    visits_per_interval = excluded.visits_per_interval,
    updated_at = timezone('utc', now());
