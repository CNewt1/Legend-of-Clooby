create table if not exists public.saves (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint save_size check (pg_column_size(data) < 400000)
);

create table if not exists public.scores (
  user_id uuid primary key references auth.users on delete cascade,
  name text not null check (char_length(name) between 2 and 16),
  cls text check (char_length(cls) <= 24),
  stage int not null default 0 check (stage between 0 and 1000),
  tower int not null default 0 check (tower between 0 and 1000),
  cp double precision not null default 0 check (cp >= 0 and cp < 1e30),
  rift int not null default 0 check (rift between 0 and 100000),
  rift_wk int not null default 0,
  updated_at timestamptz not null default now()
);

create index if not exists scores_stage on public.scores (stage desc, updated_at);
create index if not exists scores_tower on public.scores (tower desc, updated_at);
create index if not exists scores_cp on public.scores (cp desc, updated_at);
alter table public.scores add column if not exists rift int not null default 0 check (rift between 0 and 100000);
alter table public.scores add column if not exists rift_wk int not null default 0;
create index if not exists scores_rift on public.scores (rift_wk, rift desc, updated_at);

alter table public.saves enable row level security;
alter table public.scores enable row level security;

drop policy if exists "read own save" on public.saves;
drop policy if exists "add own save" on public.saves;
drop policy if exists "change own save" on public.saves;
create policy "read own save" on public.saves for select using (auth.uid() = user_id);
create policy "add own save" on public.saves for insert with check (auth.uid() = user_id);
create policy "change own save" on public.saves for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "anyone reads scores" on public.scores;
drop policy if exists "add own score" on public.scores;
drop policy if exists "change own score" on public.scores;
create policy "anyone reads scores" on public.scores for select using (true);
create policy "add own score" on public.scores for insert with check (auth.uid() = user_id);
create policy "change own score" on public.scores for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select on public.scores to anon, authenticated;
grant insert, update on public.scores to authenticated;
grant select, insert, update on public.saves to authenticated;
