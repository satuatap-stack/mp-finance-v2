create extension if not exists pgcrypto;

create table if not exists public.saved_scenarios (
  id uuid primary key default gen_random_uuid(),
  workspace_slug text not null,
  platform text not null check (platform in ('shopee', 'tiktok')),
  name text not null default 'default',
  payload jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_slug, platform)
);

create table if not exists public.cash_ledger_entries (
  id uuid primary key default gen_random_uuid(),
  workspace_slug text not null,
  txn_date date not null,
  platform text not null check (platform in ('shopee', 'tiktok')),
  order_ref text,
  sku_note text,
  qty numeric not null default 0,
  list_price_per_unit numeric not null default 0,
  seller_discount numeric not null default 0,
  platform_discount numeric not null default 0,
  fee_marketplace numeric not null default 0,
  ad_spend numeric not null default 0,
  affiliate numeric not null default 0,
  hpp numeric not null default 0,
  packing_ops numeric not null default 0,
  refund numeric not null default 0,
  created_at timestamptz not null default now()
);

alter table public.saved_scenarios enable row level security;
alter table public.cash_ledger_entries enable row level security;

drop policy if exists "Authenticated users can read saved scenarios" on public.saved_scenarios;
create policy "Authenticated users can read saved scenarios"
on public.saved_scenarios
for select
to authenticated
using (true);

drop policy if exists "Authenticated users can manage saved scenarios" on public.saved_scenarios;
create policy "Authenticated users can manage saved scenarios"
on public.saved_scenarios
for all
to authenticated
using (true)
with check (true);

drop policy if exists "Authenticated users can read ledger entries" on public.cash_ledger_entries;
create policy "Authenticated users can read ledger entries"
on public.cash_ledger_entries
for select
to authenticated
using (true);

drop policy if exists "Authenticated users can manage ledger entries" on public.cash_ledger_entries;
create policy "Authenticated users can manage ledger entries"
on public.cash_ledger_entries
for all
to authenticated
using (true)
with check (true);
