-- Run this once in Supabase Dashboard → SQL Editor

create table if not exists tracker (
  id        integer primary key,
  schools   jsonb not null default '{}',
  updated_at timestamptz default now()
);

-- Seed the single shared row
insert into tracker (id, schools)
values (1, '{}')
on conflict (id) do nothing;

-- Enable Realtime on this table
alter publication supabase_realtime add table tracker;
