create table if not exists cy_accounts (
  user_id text primary key,
  plan text not null default 'free',
  plan_until timestamptz,
  credits integer not null default 3,
  xp integer not null default 0,
  streak integer not null default 0,
  last_checkin text,
  phone_hash text,
  phone_last4 text,
  experience text,
  interest text,
  risk text,
  exchange text,
  locale text not null default 'fa',
  theme text not null default 'dark',
  latin_digits boolean not null default true,
  referral_code text not null,
  referral_applied boolean not null default false,
  paper_cash bigint not null default 1000000000,
  paper_start bigint not null default 1000000000,
  updated_at timestamptz not null default now()
);

create table if not exists cy_events (
  id bigserial primary key,
  user_id text not null,
  kind text not null,
  payload text not null,
  created_at timestamptz not null default now()
);
create index if not exists cy_events_user_idx on cy_events (user_id, id desc);

create table if not exists cy_ledger (
  id text primary key,
  user_id text not null,
  delta integer not null,
  balance_after integer not null,
  reason text not null,
  idempotency_key text not null,
  at_ms bigint not null,
  unique (user_id, idempotency_key)
);
create index if not exists cy_ledger_user_idx on cy_ledger (user_id, at_ms desc);

create table if not exists cy_analyses (
  id text primary key,
  user_id text not null,
  symbol text not null,
  payload text not null,
  created_at timestamptz not null default now()
);
create index if not exists cy_analyses_user_idx on cy_analyses (user_id, created_at desc);

create table if not exists cy_journal (
  id text primary key,
  user_id text not null,
  body text not null,
  at_ms bigint not null
);
create index if not exists cy_journal_user_idx on cy_journal (user_id, at_ms desc);

create table if not exists cy_alerts (
  id text primary key,
  user_id text not null,
  symbol text not null,
  op text not null,
  price double precision not null
);

create table if not exists cy_watch (
  user_id text not null,
  symbol text not null,
  primary key (user_id, symbol)
);

create table if not exists cy_chat (
  id bigserial primary key,
  user_id text not null,
  role text not null,
  body text not null,
  at_ms bigint not null
);
create index if not exists cy_chat_user_idx on cy_chat (user_id, id desc);

create table if not exists cy_positions (
  id text primary key,
  user_id text not null,
  symbol text not null,
  qty_micro bigint not null,
  entry_micro bigint not null,
  cost_micro bigint not null,
  opened_at bigint not null
);

create table if not exists cy_trades (
  id text primary key,
  user_id text not null,
  symbol text not null,
  pnl_micro bigint not null,
  at_ms bigint not null
);

create table if not exists cy_orders (
  id text primary key,
  user_id text not null,
  product_id text not null,
  method text not null,
  status text not null,
  credits integer not null,
  tracking text not null,
  note text not null default '',
  at_ms bigint not null
);

create table if not exists cy_lessons (
  user_id text not null,
  lesson_id text not null,
  score integer not null,
  primary key (user_id, lesson_id)
);

create table if not exists cy_holdings (
  id text primary key,
  user_id text not null,
  symbol text not null,
  qty double precision not null,
  cost_usdt double precision not null
);
