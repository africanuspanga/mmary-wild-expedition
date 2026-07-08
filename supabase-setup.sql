-- ============================================
-- Mmary Wild Expedition — Supabase Setup
-- Run this in Supabase SQL Editor
-- ============================================

-- 1. ITINERARIES TABLE
create table if not exists itineraries (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  duration text not null,
  card_description text,
  description text not null,
  image_url text,
  highlights jsonb default '[]'::jsonb,
  inclusions jsonb default '[]'::jsonb,
  exclusions jsonb default '[]'::jsonb,
  itinerary_days jsonb default '[]'::jsonb,
  pricing_tiers jsonb default '[]'::jsonb,
  is_featured boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. DESTINATIONS TABLE
create table if not exists destinations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  description text not null,
  image_url text,
  highlights jsonb default '[]'::jsonb,
  best_time text,
  activities jsonb default '[]'::jsonb,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2b. BLOGS TABLE
create table if not exists blogs (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content text not null,
  image_url text,
  category text,
  author text default 'Mmary Wild Expedition',
  read_time text default '4 min read',
  is_published boolean default true,
  published_at timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3. AUTO-UPDATE updated_at
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger itineraries_updated_at
  before update on itineraries
  for each row execute function update_updated_at();

create trigger destinations_updated_at
  before update on destinations
  for each row execute function update_updated_at();

create trigger blogs_updated_at
  before update on blogs
  for each row execute function update_updated_at();

-- 4. RLS POLICIES
alter table itineraries enable row level security;
alter table destinations enable row level security;
alter table blogs enable row level security;

-- Public read
create policy "Public can read itineraries"
  on itineraries for select
  using (true);

create policy "Public can read destinations"
  on destinations for select
  using (true);

create policy "Public can read published blogs"
  on blogs for select
  using (is_published = true);

-- Service role full access (API routes use service key)
create policy "Service role full access itineraries"
  on itineraries for all
  using (auth.role() = 'service_role');

create policy "Service role full access destinations"
  on destinations for all
  using (auth.role() = 'service_role');

create policy "Service role full access blogs"
  on blogs for all
  using (auth.role() = 'service_role');

-- 5. STORAGE BUCKET
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

create policy "Public read images"
  on storage.objects for select
  using (bucket_id = 'images');

create policy "Service role upload images"
  on storage.objects for insert
  with check (bucket_id = 'images' and auth.role() = 'service_role');

create policy "Service role update images"
  on storage.objects for update
  using (bucket_id = 'images' and auth.role() = 'service_role');

create policy "Service role delete images"
  on storage.objects for delete
  using (bucket_id = 'images' and auth.role() = 'service_role');

-- 6. SEED DATA — ITINERARIES
insert into itineraries (slug, title, duration, card_description, description, image_url, highlights, inclusions, exclusions, itinerary_days, pricing_tiers, is_featured, sort_order)
values
(
  '3-day-serengeti-ngorongoro',
  '3-Day Serengeti & Ngorongoro Safari',
  '3 Days / 2 Nights',
  'A classic short safari exploring two of Tanzania''s most iconic wildlife destinations with Big Five encounters.',
  'A classic short safari exploring two of Tanzania''s most iconic wildlife destinations. Experience the endless plains of the Serengeti and descend into the Ngorongoro Crater for unforgettable Big Five encounters.',
  '/SERENGETI 2.jpg',
  '["Full-day Serengeti game drive","Ngorongoro Crater descent","Big Five wildlife viewing","Professional safari guide","Comfortable lodge accommodation"]'::jsonb,
  '["Professional English-speaking safari guide","4x4 safari vehicle with pop-up roof","All park entry fees","Lodge accommodation with full board","Drinking water during game drives","Airport/hotel pickup and drop-off"]'::jsonb,
  '["International flights","Travel insurance","Personal items and tips","Alcoholic beverages","Optional activities"]'::jsonb,
  '[{"day":1,"title":"Arusha to Serengeti National Park","description":"Early morning departure from Arusha. Drive through the Ngorongoro highlands with stunning views. Enter Serengeti for an afternoon game drive across the endless plains. Overnight at safari lodge."},{"day":2,"title":"Full Day Serengeti Safari","description":"Full day exploring the Serengeti with morning and afternoon game drives. Search for lions, leopards, elephants, and witness the incredible wildlife of the savannah. Overnight at safari lodge."},{"day":3,"title":"Ngorongoro Crater & Return","description":"Early morning drive to Ngorongoro Crater. Descend into the caldera for a half-day game drive among the Big Five. Afternoon drive back to Arusha."}]'::jsonb,
  '[{"label":"1 Person","price":950},{"label":"2 People","price":850},{"label":"3-4 People","price":750},{"label":"5-6 People","price":700}]'::jsonb,
  true,
  1
),
(
  '5-day-northern-circuit',
  '5-Day Northern Circuit Safari',
  '5 Days / 4 Nights',
  'The ultimate northern Tanzania safari covering Tarangire, Serengeti, and Ngorongoro in one incredible trip.',
  'The ultimate northern Tanzania safari covering Tarangire, Serengeti, and Ngorongoro. See massive elephant herds, the Great Migration, and the world-famous crater all in one incredible trip.',
  '/Tanzania-safari-tours-1024x682.jpg',
  '["Three iconic national parks","Tarangire elephant herds and baobabs","Serengeti Great Migration (seasonal)","Ngorongoro Crater Big Five","Diverse landscapes and ecosystems"]'::jsonb,
  '["Professional English-speaking safari guide","4x4 safari vehicle with pop-up roof","All park entry fees","Lodge or tented camp accommodation","Full board meals","Drinking water","Airport/hotel transfers"]'::jsonb,
  '["International flights","Travel insurance","Tips and gratuities","Alcoholic beverages","Optional balloon safari"]'::jsonb,
  '[{"day":1,"title":"Arusha to Tarangire National Park","description":"Drive to Tarangire for a full day among giant baobab trees and massive elephant herds. Enjoy game drives along the Tarangire River. Overnight at lodge."},{"day":2,"title":"Tarangire to Serengeti","description":"Morning drive through the Ngorongoro highlands to the Serengeti. Afternoon game drive on the endless plains searching for predators and prey. Overnight at safari camp."},{"day":3,"title":"Full Day Serengeti","description":"Full day exploring different areas of the Serengeti. Morning and afternoon game drives with picnic lunch in the bush. Look for lion prides, cheetahs, and the Great Migration herds."},{"day":4,"title":"Serengeti to Ngorongoro","description":"Morning game drive in the Serengeti before driving to Ngorongoro Conservation Area. Afternoon at leisure on the crater rim with stunning views. Overnight at crater rim lodge."},{"day":5,"title":"Ngorongoro Crater & Return to Arusha","description":"Early morning descent into the Ngorongoro Crater. Half-day game drive in this natural amphitheater. Afternoon drive back to Arusha."}]'::jsonb,
  '[{"label":"1 Person","price":1850},{"label":"2 People","price":1650},{"label":"3-4 People","price":1450},{"label":"5-6 People","price":1350}]'::jsonb,
  true,
  2
),
(
  '7-day-grand-tanzania',
  '7-Day Grand Tanzania Safari',
  '7 Days / 6 Nights',
  'Our most comprehensive Tanzania safari covering Tarangire, Serengeti, Ngorongoro, and Lake Manyara.',
  'Our most comprehensive Tanzania safari experience. Explore Tarangire, Serengeti, Ngorongoro, and Lake Manyara with ample time to witness the full diversity of Tanzania''s wildlife and landscapes.',
  '/Big-Five-safaris-Tanzania.webp',
  '["Four major wildlife areas","Extended Serengeti game drives","Ngorongoro Crater descent","Lake Manyara tree-climbing lions","Tarangire elephant encounters","Premium lodge accommodation"]'::jsonb,
  '["Professional English-speaking safari guide","4x4 safari vehicle with pop-up roof","All park and conservation fees","Premium lodge accommodation","Full board meals throughout","Drinking water and soft drinks","Airport/hotel transfers","Flying Doctor emergency evacuation insurance"]'::jsonb,
  '["International flights","Travel insurance","Tips and gratuities","Alcoholic beverages","Optional activities (balloon safari, etc.)","Visa fees"]'::jsonb,
  '[{"day":1,"title":"Arrival & Arusha","description":"Arrive in Arusha. Meet your safari guide for a briefing about your adventure. Relax at your hotel and prepare for the days ahead. Overnight in Arusha."},{"day":2,"title":"Arusha to Tarangire","description":"Drive to Tarangire National Park for full-day game drives among baobab forests and elephant herds along the Tarangire River. Overnight at Tarangire lodge."},{"day":3,"title":"Tarangire to Serengeti","description":"Morning drive through the Great Rift Valley and Ngorongoro highlands to the Serengeti. Afternoon game drive on arrival. Overnight at Serengeti lodge."},{"day":4,"title":"Full Day Serengeti","description":"Full day exploring the Serengeti with game drives in the central and southern regions. Watch for the Great Migration herds, lion prides, and cheetah hunts."},{"day":5,"title":"Serengeti Morning & Transfer to Ngorongoro","description":"Early morning game drive in the Serengeti. After lunch, drive to the Ngorongoro Conservation Area. Enjoy sunset views from the crater rim. Overnight at rim lodge."},{"day":6,"title":"Ngorongoro Crater","description":"Descend into the Ngorongoro Crater for a full-day game drive. Encounter the Big Five, flamingos at Lake Magadi, and hippo pools. Overnight at rim lodge."},{"day":7,"title":"Lake Manyara & Return","description":"Morning visit to Lake Manyara National Park, famous for tree-climbing lions and flocks of flamingos. Afternoon drive back to Arusha. End of safari."}]'::jsonb,
  '[{"label":"1 Person","price":3100},{"label":"2 People","price":2800},{"label":"3-4 People","price":2500},{"label":"5-6 People","price":2300}]'::jsonb,
  true,
  3
),
(
  '4-day-ruaha-safari',
  '4-Day Ruaha Wilderness Safari',
  '4 Days / 3 Nights',
  'Explore Tanzania''s largest and wildest national park for an exclusive off-the-beaten-path safari experience.',
  'Explore Tanzania''s largest and wildest national park. Ruaha offers an exclusive, off-the-beaten-path safari experience with incredible predator sightings and untouched wilderness far from the tourist crowds.',
  '/african-leopard-sitting-tree-looking-around-jungle.jpg',
  '["Tanzania''s largest national park","Exclusive wilderness experience","Large lion and wild dog populations","Great Ruaha River wildlife gatherings","Walking safari options","Far from tourist crowds"]'::jsonb,
  '["Professional safari guide","4x4 safari vehicle","All park entry fees","Lodge accommodation with full board","Domestic flights (Arusha-Ruaha-Arusha)","Drinking water","Airport transfers"]'::jsonb,
  '["International flights","Travel insurance","Tips and personal expenses","Alcoholic beverages"]'::jsonb,
  '[{"day":1,"title":"Fly to Ruaha National Park","description":"Morning flight from Arusha to Ruaha. Arrive and begin your first game drive along the Great Ruaha River. Overnight at wilderness lodge."},{"day":2,"title":"Full Day Ruaha Safari","description":"Full day exploring Ruaha''s diverse landscapes. Morning and afternoon game drives through baobab-studded hills, river valleys, and open plains. Look for lions, leopards, wild dogs, and elephants."},{"day":3,"title":"Ruaha Walking Safari & Game Drive","description":"Morning walking safari with an armed ranger for an intimate bush experience. Afternoon game drive focusing on predator activity along the river. Overnight at lodge."},{"day":4,"title":"Final Game Drive & Return","description":"Early morning game drive. After brunch, transfer to the airstrip for your flight back to Arusha."}]'::jsonb,
  '[{"label":"1 Person","price":2500},{"label":"2 People","price":2200},{"label":"3-4 People","price":1950},{"label":"5-6 People","price":1800}]'::jsonb,
  false,
  4
),
(
  '6-day-safari-zanzibar',
  '6-Day Safari & Zanzibar Combo',
  '6 Days / 5 Nights',
  'The perfect combination of thrilling wildlife safari and tropical beach paradise in one unforgettable trip.',
  'The perfect combination of thrilling wildlife safari and tropical beach paradise. Experience the best of Tanzania''s national parks followed by relaxation on Zanzibar''s stunning white sand beaches.',
  '/istockphoto-1306316004-612x612.jpg',
  '["Serengeti and Ngorongoro safari","Zanzibar beach relaxation","Big Five encounters","White sand beaches and turquoise waters","Stone Town cultural experience","Best of both worlds"]'::jsonb,
  '["Professional safari guide","4x4 safari vehicle with pop-up roof","All park entry fees","Lodge and beach resort accommodation","Full board on safari, half board on Zanzibar","Domestic flight to Zanzibar","Stone Town tour","Airport transfers throughout"]'::jsonb,
  '["International flights","Travel insurance","Tips and gratuities","Water sports and optional activities","Alcoholic beverages"]'::jsonb,
  '[{"day":1,"title":"Arusha to Serengeti","description":"Drive from Arusha to Serengeti National Park with game viewing en route through the Ngorongoro highlands. Afternoon game drive. Overnight at Serengeti lodge."},{"day":2,"title":"Full Day Serengeti","description":"Full day exploring the Serengeti plains with morning and afternoon game drives. Witness incredible wildlife encounters. Overnight at lodge."},{"day":3,"title":"Ngorongoro Crater & Fly to Zanzibar","description":"Early morning Ngorongoro Crater game drive. Afternoon transfer to Arusha airport for your flight to Zanzibar. Evening at your beach resort."},{"day":4,"title":"Zanzibar Beach Day","description":"Full day enjoying Zanzibar''s beautiful beaches. Swim in turquoise waters, snorkel over coral reefs, or simply relax on white sand. Overnight at beach resort."},{"day":5,"title":"Stone Town & Spice Tour","description":"Morning visit to historic Stone Town, exploring narrow streets, markets, and cultural landmarks. Afternoon spice plantation tour. Overnight at beach resort."},{"day":6,"title":"Zanzibar Departure","description":"Enjoy a final morning on the beach before transfer to Zanzibar airport for your departure. End of trip."}]'::jsonb,
  '[{"label":"1 Person","price":2700},{"label":"2 People","price":2400},{"label":"3-4 People","price":2150},{"label":"5-6 People","price":2000}]'::jsonb,
  true,
  5
);

-- 7. SEED DATA — DESTINATIONS
insert into destinations (slug, name, tagline, description, image_url, highlights, best_time, activities, sort_order)
values
(
  'serengeti',
  'Serengeti National Park',
  'Home of the Great Migration',
  'Serengeti National Park is one of Africa''s most famous wildlife destinations, home to the Great Migration and incredible wildlife viewing year-round. Spanning over 14,750 square kilometers of endless plains, the Serengeti offers unparalleled opportunities to witness the circle of life. Visitors can see lions, elephants, leopards, cheetahs, zebras, and thousands of wildebeest across vast golden savannah. The Great Migration, where over two million wildebeest and hundreds of thousands of zebras move across the plains, is one of nature''s most spectacular events.',
  '/SERENGETI 1.jpg',
  '["The Great Migration — over 2 million wildebeest","Big Five game viewing year-round","Predator-prey action on the open plains","Hot air balloon safaris at sunrise","Iconic African savannah landscapes","Over 500 bird species"]'::jsonb,
  'June to October for the Great Migration river crossings. December to March for calving season in the southern Serengeti. Game viewing is excellent year-round.',
  '["Game drives","Hot air balloon safaris","Walking safaris","Photography tours","Bird watching","Cultural visits to Maasai villages"]'::jsonb,
  1
),
(
  'ngorongoro',
  'Ngorongoro Crater',
  'The Eighth Wonder of the World',
  'Ngorongoro Crater is one of Africa''s most remarkable natural wonders — a vast volcanic caldera sheltering an incredible concentration of wildlife within its walls. Often called the ''Garden of Eden,'' the crater floor spans 260 square kilometers and is home to approximately 25,000 large animals, including the Big Five. The steep crater walls create a natural enclosure, making this one of the best places in Africa for guaranteed wildlife sightings. The crater also supports Maasai communities who live in harmony with the wildlife on the crater rim.',
  '/NGORONGORO.jpg',
  '["World''s largest unbroken volcanic caldera","Guaranteed Big Five sightings","Dense population of lions and hyenas","Rare black rhinoceros","Flamingos on Lake Magadi","Maasai cultural heritage"]'::jsonb,
  'Game viewing is excellent year-round. June to September is dry season with thinner vegetation making wildlife easier to spot. November to April offers lush green scenery.',
  '["Crater floor game drives","Rim walking and hiking","Maasai village visits","Bird watching","Photography","Archaeological site visits at Olduvai Gorge"]'::jsonb,
  2
),
(
  'tarangire',
  'Tarangire National Park',
  'Land of Giants — Elephants & Ancient Baobabs',
  'Tarangire National Park is famous for its massive elephant herds and iconic baobab trees that dot the landscape. During the dry season, the Tarangire River becomes a lifeline for wildlife, drawing large concentrations of elephants, buffalo, wildebeest, and zebras. The park covers 2,850 square kilometers of rolling savannah, seasonal marshes, and ancient baobab forests. It offers a quieter, more exclusive safari experience compared to the Serengeti, with fewer visitors and equally spectacular wildlife.',
  '/beautiful-african-elephant.jpg',
  '["Largest elephant population in northern Tanzania","Ancient baobab tree landscapes","Over 550 bird species — a birder''s paradise","Tree-climbing pythons","Seasonal migration of wildebeest and zebras","Quiet, uncrowded safari experience"]'::jsonb,
  'July to October when animals concentrate around the Tarangire River. The dry season offers the best wildlife viewing with large herds of elephants gathering at the river.',
  '["Game drives","Walking safaris","Night game drives","Bird watching","Baobab forest exploration","Cultural tours"]'::jsonb,
  3
),
(
  'ruaha',
  'Ruaha National Park',
  'Tanzania''s Hidden Wilderness Gem',
  'Ruaha National Park is Tanzania''s largest national park and one of its best-kept secrets. Covering over 20,000 square kilometers of wild, untouched landscapes, Ruaha offers a raw and authentic safari experience far from the crowds. The park is known for its large lion and elephant populations, dramatic baobab-studded hills, and the Great Ruaha River which attracts spectacular wildlife gatherings during the dry season. For travelers seeking a genuine wilderness experience, Ruaha delivers like nowhere else.',
  '/african-leopard-sitting-tree-looking-around-jungle.jpg',
  '["Tanzania''s largest national park","One of Africa''s largest lion populations","Wild, untouched landscapes","Dramatic Ruaha River crossings","Large herds of elephants and buffalo","Rare African wild dogs"]'::jsonb,
  'June to November for best game viewing when animals gather along the Ruaha River. The dry season concentrates wildlife around water sources.',
  '["Game drives","Walking safaris","Bird watching","Fly camping","Photography","River-based game viewing"]'::jsonb,
  4
),
(
  'nyerere',
  'Nyerere National Park',
  'Africa''s Largest Game Reserve',
  'Nyerere National Park (formerly Selous Game Reserve) is one of the largest protected areas in Africa, offering a wild, off-the-beaten-path safari experience. The park is renowned for its boat safaris along the Rufiji River, walking safaris, and incredible concentration of wildlife including the largest population of African wild dogs on the continent. With diverse ecosystems ranging from riverine forests to open grasslands and lakes, Nyerere provides a uniquely varied safari experience.',
  '/beautiful-shot-huge-rhinoceros-with-blurred-background.jpg',
  '["Largest population of African wild dogs","Boat safaris on the Rufiji River","Walking safari experiences","Diverse ecosystems and landscapes","Off-the-beaten-path exclusivity","Large populations of elephants, hippos, and crocodiles"]'::jsonb,
  'June to October for dry season game viewing. Boat safaris are best during this period when river levels make navigation ideal.',
  '["Boat safaris on the Rufiji River","Game drives","Walking safaris","Fly camping","Fishing","Bird watching"]'::jsonb,
  5
),
(
  'zanzibar',
  'Zanzibar Island',
  'Tropical Paradise in the Indian Ocean',
  'Zanzibar is a stunning tropical archipelago off the coast of Tanzania, famous for its pristine white sand beaches, crystal-clear turquoise waters, and rich cultural heritage. A perfect complement to any Tanzania safari, Zanzibar offers world-class snorkeling and diving, historic Stone Town (a UNESCO World Heritage Site), spice tours, and luxurious beach resorts. Whether you are looking for a romantic honeymoon destination, a relaxing beach holiday, or a cultural adventure, Zanzibar delivers a magical island experience.',
  '/istockphoto-1306316004-612x612.jpg',
  '["World-class white sand beaches","Crystal-clear turquoise waters","Historic Stone Town — UNESCO World Heritage Site","Famous spice tours","Incredible snorkeling and diving","Romantic sunset dhow cruises"]'::jsonb,
  'June to October for dry, sunny weather. December to February is also excellent. The island is beautiful year-round with water temperatures perfect for swimming.',
  '["Beach relaxation","Snorkeling and diving","Stone Town cultural tour","Spice plantation tours","Dhow sunset cruises","Swimming with dolphins"]'::jsonb,
  6
),
(
  'kilimanjaro',
  'Mount Kilimanjaro',
  'The Roof of Africa',
  'Mount Kilimanjaro is Africa''s highest peak at 5,895 meters, and one of the most iconic mountains in the world. Rising majestically above the Tanzanian plains, Kilimanjaro is a bucket-list destination for adventurers worldwide. The mountain features multiple climbing routes ranging from 5 to 9 days, each offering unique landscapes from tropical rainforest to alpine desert to the famous snow-capped summit. Reaching Uhuru Peak at sunrise is a life-changing experience that rewards climbers with breathtaking views across the African continent.',
  '/KILI 1.jpg',
  '["Africa''s highest peak — 5,895m","No technical climbing required","Five distinct climate zones","Multiple route options","Sunrise at Uhuru Peak","Snow-capped equatorial summit"]'::jsonb,
  'January to March and June to October offer the best climbing conditions. The dry seasons provide clearer skies and better summit views.',
  '["Summit trekking (multiple routes)","Acclimatization hikes","Nature walks through rainforest zone","Photography","Cultural village visits","Post-climb celebration"]'::jsonb,
  7
);
