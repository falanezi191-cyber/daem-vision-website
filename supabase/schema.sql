-- DAEM VISION database schema. Apply only to a Supabase project explicitly chosen by the account owner.
-- The existing Supabase project on the user's account has NOT been verified, connected, or modified.
create extension if not exists pgcrypto;

create table if not exists public.products (
  id text primary key,
  name text not null,
  company text not null default 'خيارات استرشادية',
  model text not null default 'يُحدد بعد معرفة الاحتياج',
  category text not null,
  connection text,
  usage text,
  description text,
  image_url text,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);
create index if not exists products_active_category_idx on public.products(active, category);

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'inquiry',
  status text not null default 'new',
  contact_name text not null default '',
  phone text not null default '',
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists requests_created_at_idx on public.requests(created_at desc);
create index if not exists requests_status_idx on public.requests(status);

alter table public.products enable row level security;
alter table public.requests enable row level security;
-- No anon/authenticated client policies are intentionally created. The browser receives no service key.
-- Admin serverless functions authenticate a signed HttpOnly session and use service role server-side.
revoke all on table public.products from anon, authenticated;
revoke all on table public.requests from anon, authenticated;
grant all on table public.products to service_role;
grant all on table public.requests to service_role;
