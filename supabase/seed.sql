-- Parakh Plaza Initial Seed Data
-- Source: https://fabvisitingcard.in/parakh-plaza
-- Note: Existing CloudFront image URLs are preserved for owner review and can be
-- replaced with owner-approved files in Supabase Storage via the Admin Dashboard.
-- Prices are intentionally NULL (enquiry-based) until owners set specific prices.

-- 1. Categories
insert into public.categories (name_en, name_mr, slug, image_url, sort_order)
values
  (
    'Electronics & Entertainment',
    'इलेक्ट्रॉनिक्स व मनोरंजन',
    'electronics-entertainment',
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611548513340.png',
    1
  ),
  (
    'Home & Kitchen Appliances',
    'घरगुती व स्वयंपाकघर उपकरणे',
    'home-kitchen-appliances',
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611548570552.jpg',
    2
  ),
  (
    'Home & Office Furniture',
    'घरगुती व ऑफिस फर्निचर',
    'home-office-furniture',
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549011823.jpg',
    3
  ),
  (
    'Showroom Services',
    'शोरूम सेवा',
    'showroom-services',
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558690301.jpg',
    4
  )
on conflict (slug) do update set
  name_en = excluded.name_en,
  name_mr = excluded.name_mr,
  image_url = excluded.image_url,
  sort_order = excluded.sort_order;

-- 2. Verified Initial 15 Products / Services from https://fabvisitingcard.in/parakh-plaza
with cat as (
  select id, slug from public.categories
)
insert into public.products (
  category_id,
  name_en,
  name_mr,
  slug,
  description_en,
  description_mr,
  price,
  image_url,
  featured,
  is_published
)
values
  (
    (select id from cat where slug = 'electronics-entertainment'),
    'LED TV',
    'एलईडी टीव्ही (LED TV)',
    'led-tv',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611548513340.png',
    true,
    true
  ),
  (
    (select id from cat where slug = 'home-kitchen-appliances'),
    'Refrigerator',
    'फ्रीज (रेफ्रिजरेटर)',
    'refrigerator',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611548570552.jpg',
    true,
    true
  ),
  (
    (select id from cat where slug = 'home-kitchen-appliances'),
    'Washing Machine',
    'वॉशिंग मशिन',
    'washing-machine',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611548602912.jpg',
    true,
    true
  ),
  (
    (select id from cat where slug = 'home-kitchen-appliances'),
    'Air Conditioner (AC)',
    'एसी (AC)',
    'air-conditioner-ac',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611548634266.png',
    true,
    true
  ),
  (
    (select id from cat where slug = 'home-kitchen-appliances'),
    'Microwave Oven',
    'मायक्रो ओव्हन',
    'microwave-oven',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611548704047.png',
    false,
    true
  ),
  (
    (select id from cat where slug = 'home-kitchen-appliances'),
    'Flour Mill (Atta Chakki)',
    'चक्की (आटा चक्की)',
    'flour-mill-chakki',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611548875076.jpg',
    false,
    true
  ),
  (
    (select id from cat where slug = 'electronics-entertainment'),
    'Home Theatre',
    'होम थेटर',
    'home-theatre',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611548942988.png',
    true,
    true
  ),
  (
    (select id from cat where slug = 'home-office-furniture'),
    'Sofa Set & Tea Table',
    'सोफा सेट अँड टी पोई',
    'sofa-set-and-tea-table',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549011823.jpg',
    true,
    true
  ),
  (
    (select id from cat where slug = 'home-office-furniture'),
    'Wardrobe & Showcase',
    'कपाट + शोकेस',
    'wardrobe-and-showcase',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558606062.jpg',
    false,
    true
  ),
  (
    (select id from cat where slug = 'home-office-furniture'),
    'Bed',
    'पलंग',
    'bed',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558617198.jpg',
    true,
    true
  ),
  (
    (select id from cat where slug = 'home-office-furniture'),
    'Dining Table',
    'डायनिंग टेबल',
    'dining-table',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549470763.jpg',
    false,
    true
  ),
  (
    (select id from cat where slug = 'home-office-furniture'),
    'Office Furniture',
    'ऑफिस फर्निचर',
    'office-furniture',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549518139.jpg',
    false,
    true
  ),
  (
    (select id from cat where slug = 'home-kitchen-appliances'),
    'Cooler & Fan',
    'कूलर + फॅन',
    'cooler-and-fan',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611549565329.jpg',
    false,
    true
  ),
  (
    (select id from cat where slug = 'home-kitchen-appliances'),
    'Mixer Juicer & R.O. Water Filter',
    'मिक्सर ज्यूसर व R.O वॉटर फिल्टर',
    'mixer-juicer-and-ro-water-filter',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558664279.jpg',
    false,
    true
  ),
  (
    (select id from cat where slug = 'showroom-services'),
    'Easy Finance Available',
    'सोपी फायनान्स सुविधा उपलब्ध',
    'easy-finance-available',
    null,
    null,
    null,
    'https://d3k88l35vy59af.cloudfront.net/A004/1408/1611558690301.jpg',
    true,
    true
  )
on conflict (slug) do update set
  category_id = excluded.category_id,
  name_en = excluded.name_en,
  name_mr = excluded.name_mr,
  image_url = excluded.image_url,
  featured = excluded.featured,
  is_published = excluded.is_published;
