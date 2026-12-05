create table if not exists bexia_workspace (
  user_id text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
