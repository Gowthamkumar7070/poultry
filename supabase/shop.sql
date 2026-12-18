-- Private store for a single counter. Only the server service role may read or write.
create table if not exists public.vijetha_shop (
  id int primary key check (id = 1),
  version bigint not null default 0,
  state jsonb not null
);
alter table public.vijetha_shop enable row level security;
revoke all on public.vijetha_shop from anon, authenticated;
insert into public.vijetha_shop(id,state) values
 (1,'{"version":0,"prices":{"retail":{},"wholesale":{},"updated":""},"orders":[],"capacity":4,"target":5,"reward":""}')
 on conflict(id) do nothing;
