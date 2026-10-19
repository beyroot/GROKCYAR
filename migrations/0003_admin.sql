alter table cy_accounts add column if not exists is_admin boolean not null default false;
alter table cy_accounts add column if not exists header_streak integer not null default 0;
alter table cy_accounts add column if not exists header_at bigint not null default 0;
