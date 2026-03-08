-- =============================================
-- Limbus Deck Manager - Supabase SQL Migration
-- Supabase SQL Editor에 붙여넣고 실행하세요
-- =============================================

-- 보유 인격
create table if not exists owned_personas (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  prisoner_name text not null,
  persona_name text not null,
  unique(user_id, prisoner_name, persona_name)
);

-- 덱
create table if not exists decks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  name text not null default '새 덱',
  order_index integer not null default 0,
  created_at timestamptz default now()
);

-- 덱 슬롯 (수감자별 선택 인격)
create table if not exists deck_slots (
  id uuid default gen_random_uuid() primary key,
  deck_id uuid references decks(id) on delete cascade not null,
  prisoner_name text not null,
  persona_name text,
  unique(deck_id, prisoner_name)
);

-- =============================================
-- RLS (Row Level Security) - 본인 데이터만 접근
-- =============================================
alter table owned_personas enable row level security;
alter table decks enable row level security;
alter table deck_slots enable row level security;

-- owned_personas: 본인만
create policy "owned_personas_self" on owned_personas
  for all using (auth.uid() = user_id);

-- decks: 본인만
create policy "decks_self" on decks
  for all using (auth.uid() = user_id);

-- deck_slots: 본인의 덱에 속한 슬롯만
create policy "deck_slots_self" on deck_slots
  for all using (
    deck_id in (
      select id from decks where user_id = auth.uid()
    )
  );

-- =============================================
-- 인덱스 (성능 최적화)
-- =============================================
create index if not exists idx_owned_personas_user on owned_personas(user_id);
create index if not exists idx_decks_user_order on decks(user_id, order_index);
create index if not exists idx_deck_slots_deck on deck_slots(deck_id);
