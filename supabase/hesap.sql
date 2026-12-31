-- Ders Merkezi hesapları. Supabase → SQL Editor'da bir kez çalıştır.
create table if not exists public.hesaplar (
  kad text primary key,
  tuz text not null,
  ozet text not null,
  jetonlar text[] not null default '{}',
  puan integer not null default 0,
  seri integer not null default 0,
  hata integer not null default 0,
  kilit timestamptz,
  olusturma timestamptz not null default now()
);
create table if not exists public.arkadaslik (
  isteyen text not null references public.hesaplar(kad) on delete cascade,
  istenen text not null references public.hesaplar(kad) on delete cascade,
  onay boolean not null default false,
  primary key (isteyen, istenen),
  check (isteyen <> istenen)
);
-- Tablolara yalnızca sunucu fonksiyonu erişir: kural yok + RLS açık.
alter table public.hesaplar enable row level security;
alter table public.arkadaslik enable row level security;
revoke all on public.hesaplar, public.arkadaslik from anon, authenticated;
grant all on public.hesaplar, public.arkadaslik to service_role;
