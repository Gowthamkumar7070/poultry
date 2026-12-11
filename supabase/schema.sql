-- Supabase schema for Premium Poultry Website
-- Run in Supabase SQL Editor.

create extension if not exists "uuid-ossp";

create table if not exists public.rates (
  id text primary key,
  date date not null,
  updated_at timestamptz not null default now(),
  source text not null default 'manual' check (source in ('manual', 'whatsapp-parser', 'seed')),
  farm_rate numeric not null check (farm_rate >= 0),
  live_bird_rate numeric not null check (live_bird_rate >= 0),
  dressed_chicken numeric not null check (dressed_chicken >= 0),
  skinless_chicken numeric not null check (skinless_chicken >= 0),
  eggs_rate numeric not null check (eggs_rate >= 0),
  created_at timestamptz not null default now()
);

create index if not exists rates_date_idx on public.rates(date desc);

create table if not exists public.products (
  id text primary key,
  name text not null,
  image_url text not null,
  description text not null,
  availability text not null default 'Available Today',
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  image_url text not null,
  category text not null,
  featured boolean default false,
  created_at timestamptz not null default now()
);

alter table public.rates enable row level security;
alter table public.products enable row level security;
alter table public.gallery_images enable row level security;

-- Public read policy for website visitors.
create policy "public read rates" on public.rates for select using (true);
create policy "public read products" on public.products for select using (true);
create policy "public read gallery" on public.gallery_images for select using (true);

-- Writes should go through Vercel API using SUPABASE_SERVICE_ROLE_KEY or authenticated admin users.
