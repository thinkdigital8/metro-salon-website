// Service menu data transcribed verbatim from Metro The Salon's printed
// brochures (Broucher/Metro Men.pdf and Broucher/Metro Woman Brochure.pdf).
// No prices, durations or descriptions are invented — every entry here is
// sourced directly from those two documents. An asterisk (*) after a price
// is reproduced from the brochure and means the final price may vary with
// hair length/density/technique — see `priceDisclaimer` below.

export type MenuItem = {
  name: string;
  price: string;
  duration?: string;
  description?: string;
  note?: string;
  featured?: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  items: MenuItem[];
};

export const priceDisclaimer =
  'Prices marked * may vary depending on hair length, density, technique and product usage. A consultation is recommended before service.';

export const menSections: MenuCategory[] = [
  {
    id: 'm-wash',
    title: 'Hair Cleansing & Styling',
    items: [
      { name: 'Classic Hair Wash', price: '₹200', duration: '10 mins', description: 'Professional hair wash with premium shampoo and conditioner for a clean, fresh, soft, and manageable finish.' },
      { name: 'Deep Nourishing Hair Wash', price: '₹300', duration: '20 mins', description: 'Intensive cleansing and conditioning to restore moisture, soften, and revive dry or damaged hair.', note: 'Ideal for: dry, frizzy, chemically treated, or damaged hair' },
      { name: 'Detox Scalp Wash', price: '₹500', duration: '20 mins', description: 'Deep scalp cleansing to remove excess oil, pollution, buildup, and impurities for a healthier scalp.', note: 'Ideal for: oily scalp, dandruff concerns, and frequent styling product users', featured: true },
      { name: 'Energy Scalp Wash', price: '₹500', duration: '20 mins', description: 'Energizing scalp cleansing to refresh, improve circulation, and strengthen weak hair from the roots.', note: 'Ideal for: hair fall concerns, weak hair, and tired scalp' },
      { name: 'Hair Blow & Style', price: '₹150', duration: '15 mins', description: 'A professional blow-dry and styling service that enhances volume, smoothness, and shine, finished in your preferred style.' },
    ],
  },
  {
    id: 'm-cuts',
    title: 'Haircut & Beard Grooming',
    items: [
      { name: 'Classic Precision Haircut', price: '₹400', duration: '20-25 mins', description: 'A precision haircut customized to complement your face shape, lifestyle, and personal style.', featured: true },
      { name: 'Signature Beard Styling', price: '₹200', duration: '15 mins', description: 'Precision beard shaping and detailing designed to enhance your facial structure while maintaining a refined, well-groomed appearance.' },
      { name: 'Beard Maintenance Trim', price: '₹100', duration: '10 mins', description: 'A quick precision beard trim to maintain shape, symmetry, and a neat everyday appearance.' },
      { name: 'Classic Clean Shave', price: '₹200', duration: '15 mins', description: 'A traditional shaving experience using premium shaving products for a close, comfortable shave with minimal irritation.' },
      { name: 'Luxury Clean Shave', price: '₹400', duration: '30 mins', description: 'A premium shaving ritual featuring hot towel therapy, pre-shave preparation, precision razor shave, soothing post-shave treatment and aftershave.', featured: true },
    ],
  },
  {
    id: 'm-color',
    title: 'Hair Color Services',
    items: [
      { name: 'Global Hair Color', price: '₹800*', duration: '60-90 mins', description: 'Professional single-process hair coloring for complete grey coverage or a refreshed new look using premium colour systems.' },
      { name: 'Zero Ammonia Hair Color', price: '₹1000*', duration: '60-90 mins', description: 'A gentle ammonia-free colouring service that delivers rich, vibrant results while maintaining comfort, softness and shine.', note: 'Products used: Schwarzkopf Professional', featured: true },
      { name: 'Highlights & Creative Color', price: '₹1500', duration: '90-150 mins', description: 'Customized highlighting techniques that add dimension, depth, brightness and personalised style.' },
      { name: 'Beard Color', price: '₹400', duration: '20 mins', description: 'Professional beard colouring that naturally blends grey hair while enhancing beard definition.' },
    ],
  },
  {
    id: 'm-rituals',
    title: 'Hair Rituals',
    items: [
      { name: 'Relaxing Scalp Massage', price: '₹300', duration: '20 mins', description: 'A soothing oil massage that improves blood circulation, relieves stress, and nourishes the scalp.', featured: true },
      { name: 'Beard Relaxing Spa', price: '₹500', duration: '30 mins', description: 'Enriched with nourishing products, restores natural shine while leaving the beard smooth, healthy, and impeccably groomed.' },
      { name: 'Deep Nourish Hair Spa', price: '₹800', duration: '45 mins', description: 'Intensive moisture therapy for dry, rough, frizzy, and chemically treated hair.' },
      { name: 'Scalp Balance Therapy', price: '₹1200', duration: '50 mins', description: 'Targets oily scalp, dandruff, and mild hair fall while restoring scalp balance and overall scalp health.' },
      { name: 'Intense Repair Ritual', price: '₹1500', duration: '60 mins', description: 'Advanced hair reconstruction therapy that strengthens damaged hair and improves resilience and shine.' },
    ],
  },
  {
    id: 'm-texture',
    title: 'Texture Services',
    items: [
      { name: 'Hair Smoothening', price: '₹2500*', duration: '3-4 hours', description: 'Reduces frizz and leaves hair smooth, soft, glossy, and manageable.' },
      { name: 'Keratin Therapy', price: '₹2500*', duration: '3.5-5 hours', description: 'A protein-rich treatment that repairs damaged hair, restores strength, reduces frizz, and enhances shine.' },
      { name: 'Hair Botox Therapy', price: '₹2500*', duration: '3.5-5 hours', description: 'Deep restorative treatment that revitalizes damaged hair, improving elasticity and softness while preserving natural texture.' },
      { name: 'Cysteine Curl Control', price: '₹2000*', duration: '3-4 hours', description: 'Softens curls, reduces volume, and improves manageability while maintaining natural movement.', featured: true },
      { name: 'Creative Perm', price: '₹3000*', duration: '3-4 hours', description: 'Professional texture enhancement that creates long-lasting curls or waves with added body and definition.' },
    ],
  },
  {
    id: 'm-skin',
    title: 'Skin Care',
    items: [
      { name: 'Face Brightening Bleach / De-Tan', price: '₹600', duration: '10 mins', description: 'Removes tanning and instantly brightens dull skin.' },
      { name: 'Hand Brightening Bleach / De-Tan', price: '₹800', duration: '20 mins', description: 'Refreshes and brightens hands while reducing tan and uneven skin tone.' },
      { name: 'Aroma Face Relaxation Therapy', price: '₹800', duration: '20 mins', description: 'A calming facial massage using aromatic essential oils to relieve facial tension and instantly refresh tired skin.', featured: true },
      { name: 'Hydra Fresh Cleanup', price: '₹1400', duration: '35 mins', description: 'A hydrating cleanup that deeply cleanses, exfoliates, and restores moisture for soft, healthy-looking skin.' },
      { name: 'Pure Balance Cleanup', price: '₹1400', duration: '35 mins', description: 'A deep-cleansing treatment designed for oily and acne-prone skin that removes impurities and controls excess oil.' },
    ],
  },
  {
    id: 'm-facials',
    title: 'Facials',
    items: [
      { name: 'Essential Care Facial', price: '₹1800', duration: '45 mins', description: 'A refreshing, cleansing facial customised to your skin type.' },
      { name: 'Fruit Radiance Facial', price: '₹2500', duration: '50 mins', description: 'Enriched with natural fruit extracts to brighten dull skin and restore healthy radiance.' },
      { name: 'Derma Care Facial', price: '₹2800', duration: '50 mins', description: 'A skin-repairing facial using advanced formulations to improve texture, hydration, and overall skin health.' },
      { name: 'Purifying Control Facial', price: '₹2800', duration: '50 mins', description: 'Controls excess oil, minimizes breakouts, and improves clarity for acne-prone skin.' },
      { name: 'Intense Hydration Facial', price: '₹2800', duration: '50 mins', description: 'Deep hydration therapy that restores moisture balance and improves elasticity.' },
      { name: 'Radiant Glow Therapy', price: '₹3500', duration: '60 mins', description: 'Glow-enhancing facial for brighter, smoother, and more even-toned skin.', featured: true },
      { name: 'Pigmentation Control Therapy', price: '₹4200', duration: '60 mins', description: 'Targets pigmentation, uneven skin tone, and dullness.', note: 'Meladerm + Goji' },
      { name: 'Intensive Hydration & Radiance Facial', price: '₹4200', duration: '60 mins', description: 'Intensive facial focused mainly on hydration, nourishment, and brightening.', note: 'Marine plant Hydroxy' },
      { name: 'Sebum Control & Pore Refining Facial', price: '₹4200', duration: '60 mins', description: 'Controls oil, reduces acne, and minimizes open pores for smoother skin.', note: 'Porcelain Seboxy' },
      { name: 'Anti-Ageing EGF Therapy', price: '₹4200', duration: '60 mins', description: 'An advanced anti-ageing facial that improves skin firmness and reduces fine lines.' },
      { name: 'Dermal Hydra Signature Facial', price: '₹6000', duration: '75-90 mins', description: 'Advanced dermal facial that deeply cleanses, exfoliates, hydrates, and repairs for an instant glow.' },
    ],
  },
  {
    id: 'm-packages',
    title: 'Packages',
    items: [
      { name: 'Groom Signature Make-Up Styling', price: '₹2800', duration: '1.5 hours', description: 'Beard detailing, premium hair wash, professional styling, cooling facial mask, and HD groom makeup for weddings and special occasions.' },
      { name: 'Signature Groom', price: '₹3800', duration: '3-3.5 hours', description: 'Includes: Classic Haircut, Signature Beard Styling / Classic Clean Shave, Deep Nourishing Hair Wash, Face De-Tan or Bleach, Hand De-Tan or Bleach, Fruit Radiance Facial.' },
      { name: 'Elite Groom', price: '₹5800', duration: '3-3.5 hours', description: 'Includes: Classic Haircut, Luxury Clean Shave / Signature Beard Styling, Intense Repair Hair Ritual, Face De-Tan, Hand De-Tan, Radiant Glow Therapy.', featured: true },
      { name: 'Royal Groom', price: '₹7300', duration: '3-3.5 hours', description: 'Includes: Classic Haircut, Luxury Clean Shave / Signature Beard Styling, Intense Repair Hair Ritual, Face De-Tan, Hand De-Tan, Dermal Hydra Signature Facial.' },
    ],
  },
];

export const womenSections: MenuCategory[] = [
  {
    id: 'w-wash',
    title: 'Hair Wash & Styling',
    items: [
      { name: 'Classic Hair Wash', price: '₹350*', duration: '10 mins', description: 'Basic wash with conditioner for daily freshness.' },
      { name: 'Deep Cleansing Hair Wash', price: '₹550', duration: '15 mins', description: 'Cleanses deeply to remove dirt, oil, and buildup, leaving hair fresh, light, and clean.', note: 'Ideal for: oily scalp / product buildup', featured: true },
      { name: 'Premium Hair Wash', price: '₹650*', duration: '15 mins', description: 'A luxury cleansing experience using high-quality professional products to nourish the scalp and enhance softness, shine, and manageability.' },
      { name: 'Signature Blow Dry', price: '₹300', duration: '15 mins', description: 'A customized blow-dry designed to enhance your haircut with smoothness, volume, and long-lasting finish.' },
      { name: 'Advanced Styling (Hot Tools)', price: '₹1000*', duration: '40 mins', description: 'Professional styling using advanced heat tools to create curls, waves, or sleek finishes with long-lasting hold.' },
    ],
  },
  {
    id: 'w-cuts',
    title: 'Cuts',
    items: [
      { name: 'Classic Precision Cuts', price: '₹500', duration: '20 mins', description: 'A clean, structured haircut for a balanced & easy-to-maintain look.' },
      { name: 'Creative Cuts', price: '₹650', duration: '30 mins', description: 'A customized haircut using advanced techniques like layering & graduation for movement and volume.' },
      { name: 'Restyle / Transformation Cut', price: '₹800', duration: '40 mins', description: 'A complete transformation with detailed consultation & advanced techniques.', featured: true },
      { name: 'Fringe / Face Framing Detailing', price: '₹300', duration: '20 mins', description: 'Precision shaping to enhance facial features.' },
    ],
  },
  {
    id: 'w-color',
    title: 'Coloring',
    items: [
      { name: 'Global Hair Color Application', price: '₹2700*', duration: '90 mins', description: 'Single application from roots to ends using premium professional colour systems.', note: 'Products used: Wella Professionals, L’Oréal Professional' },
      { name: 'Global Hair Color (Zero Ammonia)', price: '₹3000*', duration: '90 mins', description: 'A gentle, low-damage colouring experience without ammonia.' },
      { name: 'Retouch Roots Blending', price: '₹1400', duration: '60-80 mins', description: 'Seamlessly blends regrowth with existing colour for perfect grey coverage.' },
      { name: 'Retouch Roots (Zero Ammonia)', price: '₹1600', duration: '60-80 mins', description: 'A softer root touch-up using ammonia-free formulas.' },
      { name: 'Toner / Color Correction', price: '₹2500*', duration: '40 mins', description: 'Refines tone, removes brassiness, and corrects previous colour results.' },
    ],
  },
  {
    id: 'w-highlights',
    title: 'Highlights & Dimension',
    items: [
      { name: 'Face Frame / Crown Highlights', price: '₹3500', duration: '90-120 mins', description: 'Subtle lightening around the face for brightness and enhancement.' },
      { name: 'Partial Highlights (Half Head)', price: '₹6000', duration: '120-150 mins', description: 'Creates dimension while maintaining natural depth.', featured: true },
      { name: 'Full Head Highlights', price: '₹9000*', duration: '150-180 mins', description: 'Full highlighting for maximum brightness and dimension.' },
      { name: 'Balayage / Ombre / Creative Color', price: '₹12000*', duration: '180-240 mins', description: 'Custom artistic colouring for bold or natural transformations.' },
    ],
  },
  {
    id: 'w-rituals',
    title: 'Hair & Scalp Rituals',
    items: [
      { name: 'Hair Oil Infusion Ritual', price: '₹600', duration: '30 mins', description: 'Relaxing scalp therapy improving circulation and nourishment.', featured: true },
      { name: 'Express Hair & Scalp Revive', price: '₹1400', duration: '25-30 mins', description: 'Quick conditioning for instant softness and shine.', note: 'Ideal before events' },
      { name: 'Deep Nourish Hair Spa Therapy', price: '₹1800*', duration: '45-50 mins', description: 'Intensive hydration to reduce frizz and dryness.', note: 'Ideal for dry / frizzy hair' },
      { name: 'Scalp Balance & Hair Recovery Spa', price: '₹2500*', duration: '50-60 mins', description: 'Targets hair fall, dandruff, and oil imbalance.', featured: true },
      { name: 'Intense Repair & Strength Ritual', price: '₹3000*', duration: '50-60 mins', description: 'Rebuilds damaged or chemically treated hair.' },
      { name: 'Signature Hair & Scalp Luxury Ritual', price: '₹3500*', duration: '75-90 mins', description: 'Complete indulgence with deep repair and relaxation.' },
      { name: 'Bond Repair Booster', price: '₹1000', description: 'Advanced bond-building technology that strengthens hair structure during any ritual, reducing breakage.', note: 'Add-on to any service' },
    ],
  },
  {
    id: 'w-texture',
    title: 'Hair Texture Transformation Services',
    items: [
      { name: 'Re-Bonding Treatment', price: '₹7000*', duration: '3.5-4.5 hours', description: 'A professional smoothing/re-bonding treatment to control frizz, reduce excess volume, and create a sleek, polished finish.' },
      { name: 'Keratin / Botox Treatment', price: '₹7500*', duration: '3.5-5 hours', description: 'An advanced protein-based treatment that repairs internal hair damage while reducing frizz and enhancing smoothness.' },
      { name: 'Cysteine Curl Control Therapy', price: '₹7500*', duration: '3.5-4.5 hours', description: 'A gentle restructuring service that relaxes curls and controls volume while maintaining natural movement.', featured: true },
      { name: 'Permanent Curl / Perming Design', price: '₹7500*', duration: '3-4 hours', description: 'A creative texture service that adds long-lasting curls or waves with a defined, structured finish.' },
    ],
  },
  {
    id: 'w-threading-tan',
    title: 'Threading & Skin Brightening',
    items: [
      { name: 'Eyebrows (Threading)', price: '₹100' },
      { name: 'Upper Lip / Lower Lip / Chin / Forehead (Threading)', price: '₹50' },
      { name: 'Jawline (Threading)', price: '₹100' },
      { name: 'Full Face (Threading)', price: '₹250' },
      { name: 'Upper Lip (Bleach / D-Tan)', price: '₹50' },
      { name: 'Face & Neck (Bleach / D-Tan)', price: '₹400' },
      { name: 'Underarms (Bleach / D-Tan)', price: '₹150' },
      { name: 'Full Arms (Bleach / D-Tan)', price: '₹400' },
      { name: 'Half Arms (Bleach / D-Tan)', price: '₹250' },
      { name: 'Full Legs (Bleach / D-Tan)', price: '₹700' },
      { name: 'Half Legs (Bleach / D-Tan)', price: '₹400' },
      { name: 'Full Front/Back (Bleach / D-Tan)', price: '₹500' },
      { name: 'Half Front/Back (Bleach / D-Tan)', price: '₹300' },
      { name: 'Feet/Palms (Bleach / D-Tan)', price: '₹150' },
      { name: 'Stomach (Bleach / D-Tan)', price: '₹300' },
      { name: 'Full Body (Bleach / D-Tan)', price: '₹2200' },
    ],
  },
  {
    id: 'w-waxing',
    title: 'Waxing & Body Rituals',
    items: [
      { name: 'Sugar Wax — Full Body (Classic)', price: '₹1700' },
      { name: 'Sugar Wax — Full Arms / Full Legs', price: '₹250 / ₹450' },
      { name: 'Hydro Liposoluble Wax — Full Body (Premium)', price: '₹2200' },
      { name: 'Hydro Liposoluble Wax — Full Arms / Full Legs', price: '₹350 / ₹700' },
      { name: 'Rica / Brazilian Wax — Full Body (Luxury Sensitive Care)', price: '₹3000' },
      { name: 'Rica / Brazilian Wax — Full Arms / Full Legs', price: '₹500 / ₹800' },
      { name: 'Bikini Wax — Brazilian', price: '₹1200', duration: '20-30 mins', description: 'A hygienic, professional bikini-line hair removal service using premium, skin-friendly wax.', featured: true },
      { name: 'Bikini Wax — Premium', price: '₹1500', duration: '20-30 mins' },
      { name: 'Body Polishing Ritual', price: '₹4200', duration: '90 mins', description: 'Full-body exfoliation and hydration therapy combining scrub, massage, and nourishment to remove tan and restore natural glow.', note: 'Front / Back / Hand / Leg polishing ₹800 each' },
      { name: 'Relaxing Oil Massage for Body', price: '₹2500', duration: '45 mins', description: 'An indulgent full-body oil massage designed to soothe the senses and relieve muscle tension.' },
    ],
  },
  {
    id: 'w-skinglow',
    title: 'Skin Cleanse, Treat & Glow',
    items: [
      { name: 'Aroma Face Relaxation Therapy', price: '₹800', duration: '20 mins', description: 'A calming facial massage using aromatic essential oils to relax facial muscles and refresh skin.', featured: true },
      { name: 'Hydra Fresh Cleanup', price: '₹1400', duration: '30 mins', description: 'A hydrating cleanup that cleanses, exfoliates, and restores moisture.', note: 'Ideal for dry and dehydrated skin' },
      { name: 'Pure Balance Cleanup', price: '₹1400', duration: '30 mins', description: 'A deep-cleansing treatment for oily and acne-prone skin.' },
    ],
  },
  {
    id: 'w-facials',
    title: 'Facials',
    items: [
      { name: 'Essential Care Facial', price: '₹1800', duration: '45 mins', description: 'A refreshing, cleansing facial customised to your skin type.' },
      { name: 'Fruit Radiance Facial', price: '₹2500', duration: '50 mins', description: 'A semi-organic fruit-based facial enriched with active extracts to brighten skin and improve complexion.', featured: true },
      { name: 'Derma Care Facial', price: '₹2800', duration: '50 mins', description: 'A skin-repairing facial using advanced formulations to improve texture and hydration.' },
      { name: 'Purifying Control Facial', price: '₹2800', duration: '50 mins', description: 'Targets oily and acne-prone skin by reducing excess sebum and minimizing breakouts.' },
      { name: 'Intense Hydration Facial', price: '₹2800', duration: '50 mins', description: 'Deep hydration therapy that restores moisture balance and improves elasticity.' },
      { name: 'Radiant Glow Therapy', price: '₹3500', duration: '60 mins', description: 'A glow-enhancing facial designed to improve brightness, smoothness, and even skin tone.', featured: true },
      { name: 'Pigmentation Control Therapy', price: '₹4200', duration: '60 mins', description: 'Targets pigmentation, uneven skin tone, and dullness.', note: 'Meladerm + Goji' },
      { name: 'Sebum Control & Pore Refining Facial', price: '₹4200', duration: '60 mins', description: 'Designed to control oil production, reduce acne, and minimize open pores.', note: 'Porcelain Seboxy' },
      { name: 'Intensive Hydration & Radiance Facial', price: '₹4200', duration: '60 mins', description: 'Intensive facial focused mainly on hydration, nourishment, brightening.', note: 'Marine plant Hydroxy' },
      { name: 'Anti-Ageing EGF Therapy', price: '₹4200', duration: '60 mins', description: 'An advanced anti-ageing facial that improves skin firmness and reduces fine lines.' },
      { name: 'Dermal Hydra Signature Facial', price: '₹6000', duration: '75-90 mins', description: 'A high-performance facial using advanced dermal technology for an instant glow with long-lasting results.' },
    ],
  },
  {
    id: 'w-manipedi',
    title: 'Manicure & Pedicure Rituals',
    items: [
      { name: 'Spa Care', price: '₹1800', description: 'A refreshing grooming experience including cleansing, exfoliation, massage, and hydration for healthy hands and feet.', note: 'Manicure ₹800 | Pedicure ₹1000', featured: true },
      { name: 'Marine Luxury Ritual', price: '₹2200', description: 'A mineral-rich therapy inspired by marine ingredients to detoxify, nourish, and restore skin vitality.', note: 'Manicure ₹900 | Pedicure ₹1300' },
      { name: 'Aromatic Indulgence Ritual', price: '₹2700', description: 'A deeply relaxing treatment using aromatic oils to rejuvenate skin and relieve stress.', note: 'Manicure ₹1100 | Pedicure ₹1600' },
      { name: 'Nail Cut & File (Hands/Feet)', price: '₹300' },
      { name: 'Nail Paint', price: '₹400' },
    ],
  },
  {
    id: 'w-nailart',
    title: 'Gel, Extensions & Nail Art',
    items: [
      { name: 'Gel Polish', price: '₹1000' },
      { name: 'Temporary Extensions', price: '₹1200' },
      { name: 'Acrylic Extensions', price: '₹1500' },
      { name: 'Gel Extensions', price: '₹1600' },
      { name: 'Gel Overlay', price: '₹1000' },
      { name: 'Acrylic Overlay', price: '₹1000' },
      { name: 'Nail Art', price: '₹50' },
      { name: '3D Art', price: '₹100' },
      { name: 'Gel Removal', price: '₹350' },
      { name: 'Extension Removal', price: '₹500' },
    ],
  },
  {
    id: 'w-packages',
    title: 'Beauty Signature Packages',
    items: [
      { name: 'Essential Glow Package', price: '₹6800', duration: '2.5-3 hours', description: 'Includes: Sugar Wax (Full Body), Classic Facial (Intro Range), Manicure + Pedicure (Essential), Full Body Bleach.', note: 'Ideal for: regular grooming & maintenance' },
      { name: 'Advance Care Package', price: '₹8900', duration: '3-3.5 hours', description: 'Includes: Hydro Liposoluble Wax (Full Body), Manicure + Pedicure (Spa), Hydration/Radiance Facial, Full Body Bleach.', note: 'Ideal for: visible glow & smoother skin' },
      { name: 'Executive Skin Package', price: '₹14900', duration: '4-5 hours', description: 'Includes: Rica Wax (Full Body), Advanced Treatment Facial, Spa Manicure + Pedicure, Full Body Bleach, Body Polishing.', note: 'Ideal for: deep skin treatment & repair', featured: true },
      { name: 'Luxury Skin Ritual Package', price: '₹16600', duration: '4-5 hours', description: 'Includes: Rica Wax (Full Body Premium), Dermal Hydra Signature Facial, Luxury Manicure + Pedicure, Full Body Bleach, Body Polishing.', note: 'Ideal for: premium indulgence & long-lasting results', featured: true },
    ],
  },
  {
    id: 'w-makeup',
    title: 'Makeup',
    items: [
      { name: 'Bridal HD Makeup', price: '₹15500', duration: '3.5 hours', description: 'A complete bridal transformation designed for long-lasting, flawless results.', note: 'Includes: Makeup, Hairstyling, Saree/Dupatta Draping, Lashes, Lenses, Hair Extensions, Hair Accessories, Flowers', featured: true },
      { name: 'Bridal Airbrush Makeup', price: '₹20500', duration: '3.5 hours', description: 'A lightweight, long-lasting airbrush application for a seamless, skin-like finish.', note: 'Includes: Makeup, Hairstyling, Saree/Dupatta Draping, Lashes, Lenses, Hair Extensions, Hair Accessories, Flowers' },
      { name: 'Occasion HD Makeup', price: '₹10500', duration: '3.5 hours', description: 'Elegant, customized looks for engagement, mehendi, haldi or cocktail functions.', note: 'Includes: Makeup, Hairstyling, Saree/Dupatta Draping, Lashes, Lenses, Hair Extensions, Hair Accessories' },
      { name: 'Occasion Airbrush Makeup', price: '₹12500', duration: '3.5 hours', note: 'Includes: Makeup, Hairstyling, Saree/Dupatta Draping, Lashes, Lenses, Hair Extensions, Hair Accessories' },
      { name: 'Side Bride / Guest HD Makeup', price: '₹5000', duration: '2.5 hours', note: 'Includes: Makeup, Hairstyling, Saree/Dupatta Draping, Lashes, Hair Extensions, Hair Accessories' },
      { name: 'Side Bride / Guest Airbrush Makeup', price: '₹7000', duration: '2.5 hours' },
      { name: 'Kids Styling & Makeup (Under 12)', price: '₹3500', duration: '1.5 hours', description: 'Soft, age-appropriate styling for kids, keeping the look natural and comfortable.', note: 'Includes: Light Makeup, Hairstyling' },
    ],
  },
];

// Maps each ServiceCategory slug (src/data/content.ts) to the brochure
// category ids above that belong on its dedicated page. Only genders with
// real brochure data appear — nothing is invented for a gender the brochure
// does not cover for that service.
export const serviceMenuMap: Record<string, { men?: string[]; women?: string[] }> = {
  'hair-styling-haircuts': { men: ['m-wash', 'm-cuts'], women: ['w-wash', 'w-cuts'] },
  'hair-colour-treatments': { men: ['m-color', 'm-texture'], women: ['w-color', 'w-highlights', 'w-texture'] },
  'professional-hair-care': { men: ['m-rituals'], women: ['w-rituals'] },
  'skin-care-facials': { men: ['m-skin', 'm-facials'], women: ['w-skinglow', 'w-facials'] },
  'nail-care': { women: ['w-nailart'] },
  'manicure-pedicure': { women: ['w-manipedi'] },
  'beauty-grooming': { men: ['m-packages'], women: ['w-threading-tan', 'w-waxing', 'w-makeup', 'w-packages'] },
};

export const brochures = {
  men: { href: '/brochures/metro-men-menu.pdf', label: "Men's Menu" },
  women: { href: '/brochures/metro-women-menu.pdf', label: "Women's Menu" },
};
