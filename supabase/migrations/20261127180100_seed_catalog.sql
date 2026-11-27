-- Catalogue de lancement (prix et recettes encore à l'état d'hypothèses).
-- En migration plutôt qu'en seed.sql pour qu'il arrive aussi en production
-- avec `supabase db push`. Idempotent : relancer met les lignes à jour.

insert into public.sauces (id, name, tagline, color, category, description, pairings, sort_order)
values
  ('bolo',    'Bolognaise',     'mijotée avec du vin rouge', '#A62B1F', 'classique',
   'Bœuf doré, vin rouge réduit, trois heures à feu très doux.',
   array['Tagliatelles', 'Gratin', 'Lasagnes'], 10),
  ('pesto',   'Pesto',          'à la pistache torréfiée',   '#93B447', 'audacieux',
   'Basilic, pistaches torréfiées, parmesan, zeste de citron.',
   array['Fusilli', 'Burrata', 'Légumes rôtis'], 20),
  ('tomate',  'Tomate rôtie',   'et ail confit',             '#E8431F', 'classique',
   'Tomates rôties au four, ail confit doucement, une heure de réduction.',
   array['Spaghetti', 'Œufs pochés', 'Poisson'], 30),
  ('champi',  'Champignons',    'dorés à la crème',          '#B98E5E', 'classique',
   'Champignons saisis jusqu’à bien colorer, échalote, crème, thym.',
   array['Gnocchis', 'Poulet', 'Steak'], 40),
  ('poivron', 'Poivrons rôtis', 'amandes et paprika fumé',   '#EE7A2F', 'audacieux',
   'Poivrons rôtis et pelés, amandes grillées, paprika fumé.',
   array['Poulet-riz', 'Penne', 'Dip'], 50),
  ('parm',    'Parmesan',       'et poivre noir concassé',   '#EFC84A', 'audacieux',
   'Parmesan affiné, beurre, poivre noir concassé minute.',
   array['Linguine', 'Risotto', 'Chou-fleur'], 60)
on conflict (id) do update set
  name        = excluded.name,
  tagline     = excluded.tagline,
  color       = excluded.color,
  category    = excluded.category,
  description = excluded.description,
  pairings    = excluded.pairings,
  sort_order  = excluded.sort_order;

insert into public.plans (id, name, palet_count, price_cents, free_shipping, description, badge, sort_order)
values
  ('decouverte',    'Découverte',    12, 3490, false, 'Deux palets de chaque sauce, pour goûter.',       null,              10),
  ('signature',     'Signature',     24, 6490, true,  'Trois à quatre semaines de soirs tranquilles.',  'La plus choisie', 20),
  ('grand-congelo', 'Grand congélo', 32, 8490, true,  'Pour une famille qui dîne à quatre.',            null,              30)
on conflict (id) do update set
  name          = excluded.name,
  palet_count   = excluded.palet_count,
  price_cents   = excluded.price_cents,
  free_shipping = excluded.free_shipping,
  description   = excluded.description,
  badge         = excluded.badge,
  sort_order    = excluded.sort_order;
