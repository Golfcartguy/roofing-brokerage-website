-- Roofing Broker owner dashboard: database setup for Supabase.
-- Run this whole file once in Supabase → SQL Editor → New query → Run.
-- It is safe to run again: it only creates what is missing.
-- After running it, add your login email to the admins table (see README).

create extension if not exists pgcrypto;

do $$ begin
  create type lead_status as enum ('new', 'contacted', 'referred', 'won', 'lost');
exception when duplicate_object then null; end $$;

-- People allowed into /admin. Only emails listed here can read or change data.
create table if not exists admins (
  email text primary key
);

create table if not exists contractors (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text,
  phone text,
  email text,
  license_number text,
  license_expiry date,
  insurance_expiry date,
  services text[] not null default '{}',
  areas text[] not null default '{}',
  notes text,
  active boolean not null default true
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status lead_status not null default 'new',
  name text not null,
  phone text not null,
  email text,
  contact_method text,
  address text,
  zip text,
  property_type text,
  service text,
  roof_type text,
  roof_size text,
  timeline text,
  description text,
  photos text[] not null default '{}',
  -- Referral details
  contractor_id uuid references contractors(id) on delete set null,
  referred_at timestamptz,
  earning_type text check (earning_type in ('fee', 'discount')),
  earning_amount numeric(10, 2) check (earning_amount >= 0),
  notes text
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_status_idx on leads (status);
create index if not exists leads_contractor_idx on leads (contractor_id);

create or replace function set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists leads_updated_at on leads;
create trigger leads_updated_at before update on leads
  for each row execute function set_updated_at();

-- True when the signed-in user's email is in the admins table.
create or replace function is_admin() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- Row Level Security: nobody can read or change anything unless they are an admin.
-- The website's lead form saves leads with the secret key on the server, which bypasses these rules.
alter table admins enable row level security;
alter table contractors enable row level security;
alter table leads enable row level security;

drop policy if exists "admins read admins" on admins;
create policy "admins read admins" on admins for select to authenticated using (is_admin());

drop policy if exists "admins manage contractors" on contractors;
create policy "admins manage contractors" on contractors for all to authenticated
  using (is_admin()) with check (is_admin());

drop policy if exists "admins manage leads" on leads;
create policy "admins manage leads" on leads for all to authenticated
  using (is_admin()) with check (is_admin());
