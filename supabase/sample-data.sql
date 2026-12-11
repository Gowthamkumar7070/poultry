insert into public.rates (id, date, updated_at, source, farm_rate, live_bird_rate, dressed_chicken, skinless_chicken, eggs_rate) values
('seed-1', current_date - interval '6 day', now() - interval '6 day', 'seed', 128, 148, 268, 278, 158),
('seed-2', current_date - interval '5 day', now() - interval '5 day', 'seed', 130, 150, 270, 280, 160),
('seed-3', current_date - interval '4 day', now() - interval '4 day', 'seed', 129, 150, 271, 281, 161),
('seed-4', current_date - interval '3 day', now() - interval '3 day', 'seed', 132, 152, 274, 284, 163),
('seed-5', current_date - interval '2 day', now() - interval '2 day', 'seed', 133, 153, 276, 286, 165),
('seed-6', current_date - interval '1 day', now() - interval '1 day', 'seed', 131, 151, 272, 282, 162),
('seed-today', current_date, now(), 'seed', 133, 153, 276, 286, 165)
on conflict (id) do nothing;

insert into public.products (id, name, image_url, description, availability, tags) values
('live-chicken', 'Live Chicken', '/images/live-chicken-1.jpeg', 'Healthy live birds sourced fresh from monitored poultry batches every morning.', 'Available Today', array['Live bird','Fresh arrival']),
('whole-chicken', 'Whole Chicken', '/images/whole-chicken.jpeg', 'Clean whole chicken prepared with care for families, restaurants and bulk buyers.', 'Available Today', array['Whole','Cleaned'])
on conflict (id) do nothing;
