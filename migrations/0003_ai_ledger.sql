create table if not exists bexia_ai_ledger (
  user_id text not null,
  month text not null,
  day text not null,
  calls integer not null default 0,
  day_calls integer not null default 0,
  tokens_in integer not null default 0,
  tokens_out integer not null default 0,
  micro_eur integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, month)
);
