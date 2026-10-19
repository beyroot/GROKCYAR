create table if not exists cy_hunt (
  user_id text primary key,
  started_at bigint,
  accepted_through integer not null default 0,
  drills text not null default '[]',
  updated_at timestamptz not null default now()
);
