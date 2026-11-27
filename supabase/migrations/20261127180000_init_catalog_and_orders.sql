-- MIJO : catalogue (sauces, box) et commandes.
--
-- Le catalogue est public en lecture (clé publishable / anon).
-- Les commandes ne sont lisibles et modifiables qu'avec la clé secrète
-- (service role), donc uniquement depuis le serveur Next.js.

-- ---------------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------------

create type public.sauce_category as enum ('classique', 'audacieux');

create type public.order_status as enum (
  'draft',            -- box composée sur le site, paiement pas encore branché
  'pending_payment',  -- paiement initié
  'paid',
  'cancelled'
);

-- ---------------------------------------------------------------------------
-- updated_at automatique
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Sauces
-- ---------------------------------------------------------------------------

create table public.sauces (
  id          text primary key check (id ~ '^[a-z0-9-]+$'),  -- slug stable, ex. 'bolo'
  name        text not null,
  tagline     text not null,                                  -- ex. 'mijotée avec du vin rouge'
  color       text not null check (color ~ '^#[0-9A-Fa-f]{6}$'),
  category    public.sauce_category not null,
  description text not null,
  pairings    text[] not null default '{}',
  sort_order  integer not null default 0,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.sauces is 'Sauces MIJO. 1 palet = 1 assiette.';

create trigger sauces_set_updated_at
  before update on public.sauces
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Box (formules)
-- ---------------------------------------------------------------------------

create table public.plans (
  id            text primary key check (id ~ '^[a-z0-9-]+$'),  -- ex. 'signature'
  name          text not null,
  palet_count   integer not null check (palet_count > 0),
  price_cents   integer not null check (price_cents >= 0),
  free_shipping boolean not null default false,
  description   text not null,
  badge         text,                                           -- ex. 'La plus choisie'
  sort_order    integer not null default 0,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

comment on table public.plans is 'Box proposées. Le prix est TTC, en centimes.';

create trigger plans_set_updated_at
  before update on public.plans
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Commandes
-- ---------------------------------------------------------------------------

create table public.orders (
  id            uuid primary key default gen_random_uuid(),
  plan_id       text not null references public.plans (id),
  -- copie des conditions au moment de la commande
  palet_count   integer not null check (palet_count > 0),
  price_cents   integer not null check (price_cents >= 0),
  free_shipping boolean not null,
  status        public.order_status not null default 'draft',
  source        text,  -- origine de la commande, ex. 'site'
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index orders_created_at_idx on public.orders (created_at desc);
create index orders_plan_id_idx on public.orders (plan_id);

create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

create table public.order_items (
  order_id uuid not null references public.orders (id) on delete cascade,
  sauce_id text not null references public.sauces (id),
  quantity integer not null check (quantity > 0),
  primary key (order_id, sauce_id)
);

create index order_items_sauce_id_idx on public.order_items (sauce_id);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.sauces      enable row level security;
alter table public.plans       enable row level security;
alter table public.orders      enable row level security;
alter table public.order_items enable row level security;

create policy "Sauces actives lisibles par tous"
  on public.sauces for select
  to anon, authenticated
  using (is_active);

create policy "Box actives lisibles par tous"
  on public.plans for select
  to anon, authenticated
  using (is_active);

-- Aucune policy sur orders / order_items : seul le service role (qui ignore
-- RLS) peut y accéder.

-- ---------------------------------------------------------------------------
-- create_draft_order : enregistre une box composée, en une transaction.
--
-- Le prix et le nombre de palets viennent de la table plans, jamais du client.
-- p_items : objet JSON { "<sauce_id>": quantité, ... }
-- ---------------------------------------------------------------------------

create or replace function public.create_draft_order(
  p_plan_id text,
  p_items   jsonb,
  p_source  text default null
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_plan     public.plans%rowtype;
  v_total    integer;
  v_order_id uuid;
begin
  select * into v_plan
  from public.plans
  where id = p_plan_id and is_active;

  if not found then
    raise exception 'Box inconnue : %', p_plan_id using errcode = '22023';
  end if;

  if p_items is null or jsonb_typeof(p_items) <> 'object' then
    raise exception 'p_items doit être un objet JSON' using errcode = '22023';
  end if;

  -- quantités : entiers positifs ou nuls, raisonnables
  if exists (
    select 1
    from jsonb_each(p_items) as i (sauce_id, qty)
    where jsonb_typeof(qty) <> 'number'
       or (qty #>> '{}') !~ '^[0-9]{1,4}$'
  ) then
    raise exception 'Quantité invalide' using errcode = '22023';
  end if;

  -- sauces existantes et actives
  if exists (
    select 1
    from jsonb_object_keys(p_items) as k (sauce_id)
    where not exists (
      select 1 from public.sauces s where s.id = k.sauce_id and s.is_active
    )
  ) then
    raise exception 'Sauce inconnue' using errcode = '22023';
  end if;

  select coalesce(sum((qty #>> '{}')::integer), 0) into v_total
  from jsonb_each(p_items) as i (sauce_id, qty);

  if v_total <> v_plan.palet_count then
    raise exception 'La box % contient % palets, % reçus',
      v_plan.name, v_plan.palet_count, v_total
      using errcode = '22023';
  end if;

  insert into public.orders (plan_id, palet_count, price_cents, free_shipping, source)
  values (v_plan.id, v_plan.palet_count, v_plan.price_cents, v_plan.free_shipping, left(p_source, 40))
  returning id into v_order_id;

  insert into public.order_items (order_id, sauce_id, quantity)
  select v_order_id, i.sauce_id, (i.qty #>> '{}')::integer
  from jsonb_each(p_items) as i (sauce_id, qty)
  where (i.qty #>> '{}')::integer > 0;

  return v_order_id;
end;
$$;

revoke execute on function public.create_draft_order (text, jsonb, text) from public, anon, authenticated;
grant execute on function public.create_draft_order (text, jsonb, text) to service_role;
