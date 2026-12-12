export type CategorySlug =
  | 'all'
  | 'chandan-dhoop'
  | 'floral-dhoop'
  | 'masala-incense'
  | 'herbal-cones'
  | 'jars-coffrets';

export interface ProductGalleryImage {
  id: string;
  src: string;
  alt: string;
  viewLabel: string;
  objectPosition?: string;
  zoomScale?: number;
}

export interface ProductVariant {
  id: string;
  label: string;
  priceLabel: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  collectionName: string;
  badge?: 'Best Seller' | 'New Arrival' | 'Signature';
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  priceLabel: string;
  variants: ProductVariant[];
  burnTimePlaceholder: string;
  ingredientsPlaceholder: string;
  certificationPlaceholder: string;
  originNote: string;
  shortDescription: string;
  storyDescription: string;
  ritualGuide: string;
  fragranceArchitecture: {
    opening: string;
    heart: string;
    lingering: string;
  };
  gallery: ProductGalleryImage[];
  seoTitle: string;
  seoDescription: string;
}

export const CATEGORIES: { id: CategorySlug; label: string; description: string }[] = [
  {
    id: 'all',
    label: 'All Creations',
    description: 'Complete EK NAAM dhoop, masala incense, jars, and gift coffrets.',
  },
  {
    id: 'chandan-dhoop',
    label: 'Chandan & Sandal',
    description: 'Sacred Chandan Dhoop and Mysore Sandalwood formulations.',
  },
  {
    id: 'floral-dhoop',
    label: 'Floral Dhoop',
    description: 'Mogra jasmine and damask Gulab temple florals.',
  },
  {
    id: 'masala-incense',
    label: 'Masala Incense',
    description: 'Hand-rolled masala incense sticks and signature collections.',
  },
  {
    id: 'herbal-cones',
    label: 'Herbal & Cones',
    description: 'Traditional herbal dhoop batti and hand-shaped dhoop cones.',
  },
  {
    id: 'jars-coffrets',
    label: 'Jars & Gift Boxes',
    description: 'Apothecary dhoop jars and ceremonial luxury gift coffrets.',
  },
];

const IMG_HERO = '/src/assets/images/eknaam_hero_incense_1797072453300.jpg';
const IMG_CHANDAN_JAR = '/src/assets/images/eknaam_chandan_dhoop_jar_1797072454090.jpg';
const IMG_FLORAL = '/src/assets/images/eknaam_floral_mogra_gulab_1797072454624.jpg';
const IMG_MASALA = '/src/assets/images/eknaam_masala_incense_sticks_1797072455111.jpg';
const IMG_CONES = '/src/assets/images/eknaam_dhoop_cones_herbal_1797072454995.jpg';
const IMG_GIFT = '/src/assets/images/eknaam_luxury_gift_box_1797072455847.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-chandan-dhoop',
    slug: 'premium-chandan-dhoop',
    name: 'Premium Chandan Dhoop',
    subtitle: 'Sacred Golden Sandalwood Batti',
    category: 'chandan-dhoop',
    categoryLabel: 'Chandan & Sandal',
    collectionName: 'Sacred Woods House',
    badge: 'Best Seller',
    isBestSeller: true,
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'std', label: '[Standard Box — Edit Weight]', priceLabel: '₹ [Price]' },
      { id: 'jar', label: '[Apothecary Jar — Edit Weight]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Burn Time — Edit]',
    ingredientsPlaceholder: '[Sandalwood & Natural Resin Blend — Editable Placeholder]',
    certificationPlaceholder: '[Purity & Batch Standard — Editable Placeholder]',
    originNote: 'Handcrafted in India · Small-Batch Cured',
    shortDescription:
      'Velvety, meditative Chandan Dhoop shaped in the quiet rhythm of morning temple rituals.',
    storyDescription:
      'Formulated for still mornings and evening sandhya prayers, our Premium Chandan Dhoop releases a warm, creamy wood aroma that settles softly into stone, linen, and timber without harshness.',
    ritualGuide:
      'Light the tip of one dhoop stick or cylinder until a gentle ember forms, extinguish the flame, and rest it in a brass or stone holder.',
    fragranceArchitecture: {
      opening: 'Sun-warmed heartwood shavings & subtle resinous warmth',
      heart: 'Creamy aged chandan stillness & soft dry spice',
      lingering: 'Grounded temple wood trail across quiet interiors',
    },
    gallery: [
      {
        id: 'chandan-1',
        src: IMG_CHANDAN_JAR,
        alt: 'EK NAAM Premium Chandan Dhoop jar and handcrafted dhoop sticks on travertine stone',
        viewLabel: 'Jar & Sticks',
        objectPosition: 'center center',
      },
      {
        id: 'chandan-2',
        src: IMG_CHANDAN_JAR,
        alt: 'Close-up of raw sandalwood and hand-rolled Chandan Dhoop cylinders',
        viewLabel: 'Raw Wood Detail',
        objectPosition: '82% 78%',
        zoomScale: 1.35,
      },
      {
        id: 'chandan-3',
        src: IMG_HERO,
        alt: 'Burning Chandan Dhoop in matte black and antique brass burner',
        viewLabel: 'Burning Ritual',
        objectPosition: '36% 62%',
      },
      {
        id: 'chandan-4',
        src: IMG_GIFT,
        alt: 'EK NAAM presentation packaging and brass holder lifestyle view',
        viewLabel: 'Packaging View',
        objectPosition: '40% 55%',
      },
    ],
    seoTitle: 'Premium Chandan Dhoop | Buy Chandan Dhoop Online — EK NAAM',
    seoDescription:
      'Order EK NAAM Premium Chandan Dhoop handcrafted in India. Rich sacred sandalwood aroma for meditation and daily rituals via direct WhatsApp enquiry.',
  },
  {
    id: 'prod-mysore-sandal',
    slug: 'mysore-sandal-dhoop',
    name: 'Mysore Sandal Dhoop',
    subtitle: 'Heritage Heartwood Reserve',
    category: 'chandan-dhoop',
    categoryLabel: 'Chandan & Sandal',
    collectionName: 'Sacred Woods House',
    badge: 'Signature',
    isBestSeller: true,
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'std', label: '[Reserve Tube — Edit Weight]', priceLabel: '₹ [Price]' },
      { id: 'grand', label: '[Grand Collector — Edit Weight]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Burn Time — Edit]',
    ingredientsPlaceholder: '[Mysore Sandalwood & Binder — Editable Placeholder]',
    certificationPlaceholder: '[Origin & Purity Note — Editable Placeholder]',
    originNote: 'Handcrafted in India · Heritage Reserve',
    shortDescription:
      'Deep, noble Mysore Sandal Dhoop crafted for contemplative spaces, libraries, and serene sanctuary rituals.',
    storyDescription:
      'Inspired by the royal fragrance traditions of southern India, Mysore Sandal Dhoop balances honeyed wood richness with dry, earthy poise. Every stick is rolled slowly and shade-cured to preserve delicate aromatic oils.',
    ritualGuide:
      'Place away from direct drafts so the aromatic plume rises slowly and fills the room evenly.',
    fragranceArchitecture: {
      opening: 'Dry noble timber & pale aromatic bark',
      heart: 'Velvet Mysore sandalwood creaminess',
      lingering: 'Warm resinous amber-wood serenity',
    },
    gallery: [
      {
        id: 'mysore-1',
        src: IMG_HERO,
        alt: 'EK NAAM Mysore Sandal Dhoop smoldering in antique brass incense vessel',
        viewLabel: 'Burning Ritual',
        objectPosition: '35% 58%',
      },
      {
        id: 'mysore-2',
        src: IMG_CHANDAN_JAR,
        alt: 'Matte black apothecary jar with sandalwood dhoop batti',
        viewLabel: 'Apothecary Vessel',
        objectPosition: 'center center',
      },
      {
        id: 'mysore-3',
        src: IMG_MASALA,
        alt: 'Hand-rolled wooden sandalwood masala sticks tied in raw twine',
        viewLabel: 'Hand-Rolled Detail',
        objectPosition: '50% 45%',
      },
      {
        id: 'mysore-4',
        src: IMG_GIFT,
        alt: 'Mysore Sandal Dhoop gift presentation on travertine plinth',
        viewLabel: 'Presentation Box',
        objectPosition: 'center center',
      },
    ],
    seoTitle: 'Mysore Sandal Dhoop | Luxury Sandalwood Dhoop India — EK NAAM',
    seoDescription:
      'Experience EK NAAM Mysore Sandal Dhoop. Artisanal Indian sandalwood dhoop crafted for tranquil homes and sacred spaces. Enquire on WhatsApp.',
  },
  {
    id: 'prod-mogra-dhoop',
    slug: 'mogra-dhoop',
    name: 'Mogra Dhoop',
    subtitle: 'Night-Blooming Jasmine Sanctuary',
    category: 'floral-dhoop',
    categoryLabel: 'Floral Dhoop',
    collectionName: 'Temple Florals House',
    badge: 'New Arrival',
    isNewArrival: true,
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'std', label: '[Ivory Cylinder — Edit Weight]', priceLabel: '₹ [Price]' },
      { id: 'duo', label: '[Floral Duo Set — Edit Weight]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Burn Time — Edit]',
    ingredientsPlaceholder: '[Mogra Floral Blend & Base — Editable Placeholder]',
    certificationPlaceholder: '[Quality Standard — Editable Placeholder]',
    originNote: 'Handcrafted in India · Floral Atelier',
    shortDescription:
      'Luminous white mogra jasmine blossoms translated into a soft, dewy evening dhoop.',
    storyDescription:
      'Evoking courtyard verandas after dusk, Mogra Dhoop pairs delicate jasmine nectar with subtle creamy woods so the floral note stays pure, airy, and deeply calming rather than overpowering.',
    ritualGuide:
      'Ideal for twilight wind-down, welcoming guests, or refreshing living spaces after dusk.',
    fragranceArchitecture: {
      opening: 'Dewy white mogra petals & green stem freshness',
      heart: 'Opulent Indian jasmine garland warmth',
      lingering: 'Soft musk-wood and clean petal trail',
    },
    gallery: [
      {
        id: 'mogra-1',
        src: IMG_FLORAL,
        alt: 'EK NAAM Mogra Dhoop luxury ivory cylinder surrounded by white jasmine blossoms',
        viewLabel: 'Floral Tube',
        objectPosition: '28% 50%',
      },
      {
        id: 'mogra-2',
        src: IMG_FLORAL,
        alt: 'Mogra jasmine dhoop cone smoldering in antique brass holder',
        viewLabel: 'Brass Burner View',
        objectPosition: '76% 60%',
        zoomScale: 1.25,
      },
      {
        id: 'mogra-3',
        src: IMG_CONES,
        alt: 'Handcrafted dhoop batti and cones resting in brushed brass dish',
        viewLabel: 'Dhoop Texture',
        objectPosition: '42% 55%',
      },
      {
        id: 'mogra-4',
        src: IMG_HERO,
        alt: 'Mogra Dhoop lifestyle burning scene in sunlit courtyard',
        viewLabel: 'Sanctuary Mood',
        objectPosition: 'center center',
      },
    ],
    seoTitle: 'Mogra Dhoop | Luxury Jasmine Floral Dhoop Online — EK NAAM',
    seoDescription:
      'Buy EK NAAM Mogra Dhoop online. Delicate night-blooming jasmine dhoop crafted in India with ivory and gold luxury packaging.',
  },
  {
    id: 'prod-gulab-dhoop',
    slug: 'gulab-dhoop',
    name: 'Gulab Dhoop',
    subtitle: 'Velvet Damask Rose Offering',
    category: 'floral-dhoop',
    categoryLabel: 'Floral Dhoop',
    collectionName: 'Temple Florals House',
    badge: 'Best Seller',
    isBestSeller: true,
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'std', label: '[Obsidian Cylinder — Edit Weight]', priceLabel: '₹ [Price]' },
      { id: 'box', label: '[Ceremonial Box — Edit Weight]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Burn Time — Edit]',
    ingredientsPlaceholder: '[Damask Rose & Botanical Base — Editable Placeholder]',
    certificationPlaceholder: '[Quality Standard — Editable Placeholder]',
    originNote: 'Handcrafted in India · Rose Atelier',
    shortDescription:
      'Lush, velvet damask rose petals layered over warm sacred resins for timeless grace.',
    storyDescription:
      'Inspired by ceremonial rosewater offerings and heritage Indian attars, Gulab Dhoop captures the full depth of crushed crimson petals—rich, honeyed, and softly spiced.',
    ritualGuide:
      'Pair with a brass dish during celebratory mornings, quiet reading hours, or festive gatherings.',
    fragranceArchitecture: {
      opening: 'Freshly crushed crimson rose petals',
      heart: 'Velvety gulab attar & warm floral nectar',
      lingering: 'Soft resinous amber & dry wood base',
    },
    gallery: [
      {
        id: 'gulab-1',
        src: IMG_FLORAL,
        alt: 'EK NAAM Gulab Dhoop matte black cylinder with crimson rose petals and brass burner',
        viewLabel: 'Packaging & Rose',
        objectPosition: '62% 50%',
      },
      {
        id: 'gulab-2',
        src: IMG_FLORAL,
        alt: 'Lit floral dhoop cone in antique brass vessel beside rose petals',
        viewLabel: 'Burning Detail',
        objectPosition: '78% 58%',
        zoomScale: 1.3,
      },
      {
        id: 'gulab-3',
        src: IMG_GIFT,
        alt: 'Luxury floral coffret and solid brass dhoop plate',
        viewLabel: 'Coffret Pairing',
        objectPosition: '68% 55%',
      },
      {
        id: 'gulab-4',
        src: IMG_HERO,
        alt: 'Evening sanctuary ambiance with gentle incense smoke',
        viewLabel: 'Lifestyle Mood',
        objectPosition: '38% 55%',
      },
    ],
    seoTitle: 'Gulab Dhoop | Luxury Rose Dhoop Batti India — EK NAAM',
    seoDescription:
      'Discover EK NAAM Gulab Dhoop crafted with damask rose inspiration. Luxury Indian rose dhoop available to order directly on WhatsApp.',
  },
  {
    id: 'prod-masala-sticks',
    slug: 'handmade-masala-incense-sticks',
    name: 'Handmade Masala Incense Sticks',
    subtitle: 'Artisanal Hand-Rolled Agarbatti',
    category: 'masala-incense',
    categoryLabel: 'Masala Incense',
    collectionName: 'Hand-Rolled Masala House',
    badge: 'Best Seller',
    isBestSeller: true,
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'std', label: '[Drawer Box — Edit Stick Count]', priceLabel: '₹ [Price]' },
      { id: 'bulk', label: '[Atelier Bundle — Edit Weight]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Burn Time — Edit]',
    ingredientsPlaceholder: '[Masala Botanicals, Spices & Woods — Editable Placeholder]',
    certificationPlaceholder: '[Craft & Batch Standard — Editable Placeholder]',
    originNote: 'Hand-Rolled in India · Artisanal Masala',
    shortDescription:
      'Authentic hand-rolled masala incense sticks rich in textured spices, woods, and natural resins.',
    storyDescription:
      'Crafted using the classical Indian masala rolling technique rather than dipped charcoal, each bamboo-cored incense stick carries a tactile, fragrant paste of ground spices, woods, and aromatic gums.',
    ritualGuide:
      'Hold flame to the masala tip for a few seconds, gently fan out the flame, and set into an ash catcher.',
    fragranceArchitecture: {
      opening: 'Crushed green cardamom, clove bud & aromatic bark',
      heart: 'Warm temple resins & aged sandalwood paste',
      lingering: 'Spiced honeyed timber that anchors the room',
    },
    gallery: [
      {
        id: 'masala-1',
        src: IMG_MASALA,
        alt: 'EK NAAM Handmade Masala Incense Sticks bound in cotton twine on black and gold box',
        viewLabel: 'Bundle & Box',
        objectPosition: 'center center',
      },
      {
        id: 'masala-2',
        src: IMG_MASALA,
        alt: 'Macro view of textured hand-rolled masala agarbatti sticks and spices',
        viewLabel: 'Masala Texture',
        objectPosition: '48% 52%',
        zoomScale: 1.32,
      },
      {
        id: 'masala-3',
        src: IMG_GIFT,
        alt: 'Masala incense sleeve inside luxury suede-lined presentation box',
        viewLabel: 'Gift Sleeve',
        objectPosition: '62% 58%',
      },
      {
        id: 'masala-4',
        src: IMG_HERO,
        alt: 'Serene sunlit Indian courtyard incense ritual',
        viewLabel: 'Ritual Setting',
        objectPosition: 'center center',
      },
    ],
    seoTitle: 'Handmade Masala Incense Sticks | Best Incense Sticks in India — EK NAAM',
    seoDescription:
      'Shop EK NAAM Handmade Masala Incense Sticks. Traditional hand-rolled Indian agarbatti crafted for slow, clean aromatic rituals.',
  },
  {
    id: 'prod-herbal-batti',
    slug: 'herbal-dhoop-batti',
    name: 'Herbal Dhoop Batti',
    subtitle: 'Wild Botanical & Forest Resin Sticks',
    category: 'herbal-cones',
    categoryLabel: 'Herbal & Cones',
    collectionName: 'Botanical Apothecary House',
    badge: 'New Arrival',
    isNewArrival: true,
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'std', label: '[Matte Canister — Edit Weight]', priceLabel: '₹ [Price]' },
      { id: 'refill', label: '[Refill Pouch — Edit Weight]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Burn Time — Edit]',
    ingredientsPlaceholder: '[Herbal Roots, Leaves & Resins — Editable Placeholder]',
    certificationPlaceholder: '[Botanical Purity Standard — Editable Placeholder]',
    originNote: 'Handcrafted in India · Herbal Atelier',
    shortDescription:
      'Earthy, cleansing herbal dhoop batti sculpted without bamboo cores for pure botanical smoke.',
    storyDescription:
      'Rooted in traditional Indian home purification rituals, our Herbal Dhoop Batti brings together sun-dried botanicals, forest resins, and calming herbs for restorative mornings and mindful breathwork.',
    ritualGuide:
      'Rest one bamboo-free batti horizontally on ash or upright in a heavy brass holder.',
    fragranceArchitecture: {
      opening: 'Crisp wild herbs & sun-dried forest leaves',
      heart: 'Earthy sacred resin & vetiver root warmth',
      lingering: 'Clean, grounding herbaceous stillness',
    },
    gallery: [
      {
        id: 'herbal-1',
        src: IMG_CONES,
        alt: 'EK NAAM Herbal Dhoop Batti and cones in hammered antique brass bowl with matte black jar',
        viewLabel: 'Brass Bowl & Jar',
        objectPosition: 'center center',
      },
      {
        id: 'herbal-2',
        src: IMG_CONES,
        alt: 'Close-up of thick botanical textured herbal dhoop batti sticks',
        viewLabel: 'Botanical Detail',
        objectPosition: '22% 48%',
        zoomScale: 1.35,
      },
      {
        id: 'herbal-3',
        src: IMG_CHANDAN_JAR,
        alt: 'Hand-rolled dhoop batti bundled with twine beside dark jar',
        viewLabel: 'Batti Bundle',
        objectPosition: '78% 72%',
      },
      {
        id: 'herbal-4',
        src: IMG_HERO,
        alt: 'Herbal dhoop smoke rising in architectural sanctuary',
        viewLabel: 'Smoke & Ritual',
        objectPosition: '36% 52%',
      },
    ],
    seoTitle: 'Herbal Dhoop Batti | Natural Bamboo-Free Herbal Dhoop — EK NAAM',
    seoDescription:
      'Buy EK NAAM Herbal Dhoop Batti online. Thick botanical dhoop batti crafted in India for cleansing rituals and calm spaces.',
  },
  {
    id: 'prod-dhoop-cones',
    slug: 'dhoop-cones',
    name: 'Dhoop Cones',
    subtitle: 'Hand-Molded Ceremonial Cones',
    category: 'herbal-cones',
    categoryLabel: 'Herbal & Cones',
    collectionName: 'Botanical Apothecary House',
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'std', label: '[Standard Tin — Edit Cone Count]', priceLabel: '₹ [Price]' },
      { id: 'brass', label: '[Cones + Brass Dish — Edit]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Burn Time — Edit]',
    ingredientsPlaceholder: '[Resin, Wood Powder & Botanicals — Editable Placeholder]',
    certificationPlaceholder: '[Batch Standard — Editable Placeholder]',
    originNote: 'Hand-Shaped in India · Small-Batch',
    shortDescription:
      'Dense, slow-smoldering dhoop cones offering concentrated aroma for focused meditation and evening puja.',
    storyDescription:
      'Shaped into clean architectural pyramids, EK NAAM Dhoop Cones ignite effortlessly and release a steady ribbon of fragrant smoke ideal for short rituals, yoga studios, and serene bedside corners.',
    ritualGuide:
      'Place upright on the included ceramic or brass plinth, light the apex, and enjoy a compact ash footprint.',
    fragranceArchitecture: {
      opening: 'Warm toasted resin & gentle wood smoke',
      heart: 'Deep spice-kissed heartwood & botanical blend',
      lingering: 'Focused, comforting sanctuary warmth',
    },
    gallery: [
      {
        id: 'cones-1',
        src: IMG_CONES,
        alt: 'EK NAAM Dhoop Cones burning in antique brass bowl on travertine',
        viewLabel: 'Burning Cone',
        objectPosition: '46% 52%',
      },
      {
        id: 'cones-2',
        src: IMG_FLORAL,
        alt: 'Handcrafted dhoop cones arranged beside brass holder and floral petals',
        viewLabel: 'Cone Styling',
        objectPosition: '64% 66%',
      },
      {
        id: 'cones-3',
        src: IMG_MASALA,
        alt: 'Charcoal and botanical dhoop cones with aromatic spices',
        viewLabel: 'Spice & Cone',
        objectPosition: '82% 48%',
      },
      {
        id: 'cones-4',
        src: IMG_GIFT,
        alt: 'Dhoop cone lit on solid brass dish inside EK NAAM coffret',
        viewLabel: 'Brass Plinth',
        objectPosition: '76% 54%',
      },
    ],
    seoTitle: 'Dhoop Cones | Luxury Handcrafted Indian Dhoop Cones — EK NAAM',
    seoDescription:
      'Explore EK NAAM Dhoop Cones crafted in India for focused meditation, puja, and refined home fragrance. Order via WhatsApp.',
  },
  {
    id: 'prod-dhoop-jars',
    slug: 'premium-dhoop-jars',
    name: 'Premium Dhoop Jars',
    subtitle: 'Matte Obsidian & Brushed Brass Vessels',
    category: 'jars-coffrets',
    categoryLabel: 'Jars & Gift Boxes',
    collectionName: 'Collector Vessels House',
    badge: 'New Arrival',
    isNewArrival: true,
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'chandan', label: '[Chandan Edition — Edit Weight]', priceLabel: '₹ [Price]' },
      { id: 'herbal', label: '[Herbal Edition — Edit Weight]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Burn Time — Edit]',
    ingredientsPlaceholder: '[Signature Dhoop Formulation — Editable Placeholder]',
    certificationPlaceholder: '[Packaging & Batch Standard — Editable Placeholder]',
    originNote: 'Airtight Apothecary Glass · Reusable Brass Lid',
    shortDescription:
      'Reusable matte black apothecary jars topped with brushed antique gold lids to seal aroma freshness.',
    storyDescription:
      'Designed to belong on marble mantels and altar consoles, our Premium Dhoop Jars protect delicate botanical oils from humidity while turning everyday storage into an architectural object.',
    ritualGuide:
      'Seal the brushed brass lid firmly after every ritual to preserve natural fragrance potency.',
    fragranceArchitecture: {
      opening: 'Freshly unsealed sandalwood & resin bouquet',
      heart: 'Sustained aromatic richness preserved airtight',
      lingering: 'Clean warmth across repeated openings',
    },
    gallery: [
      {
        id: 'jars-1',
        src: IMG_CHANDAN_JAR,
        alt: 'EK NAAM Premium Dhoop Jar in matte black glass with brushed gold lid',
        viewLabel: 'Obsidian Jar',
        objectPosition: 'center center',
      },
      {
        id: 'jars-2',
        src: IMG_CONES,
        alt: 'Matte black canister with warm wood lid beside brass dhoop bowl',
        viewLabel: 'Canister Edition',
        objectPosition: '78% 45%',
      },
      {
        id: 'jars-3',
        src: IMG_GIFT,
        alt: 'Pair of antique gold-capped glass dhoop jars nestled in suede tray',
        viewLabel: 'Twin Jar Coffret',
        objectPosition: '36% 58%',
      },
      {
        id: 'jars-4',
        src: IMG_HERO,
        alt: 'Vessel and incense burner in warm travertine architectural setting',
        viewLabel: 'Interior Setting',
        objectPosition: 'center center',
      },
    ],
    seoTitle: 'Premium Dhoop Jars | Luxury Apothecary Incense Jars — EK NAAM',
    seoDescription:
      'Shop EK NAAM Premium Dhoop Jars with brushed gold lids. Airtight luxury storage for artisan dhoop batti and cones.',
  },
  {
    id: 'prod-gift-boxes',
    slug: 'luxury-gift-boxes',
    name: 'Luxury Gift Boxes',
    subtitle: 'Bespoke Ceremonial Fragrance Coffrets',
    category: 'jars-coffrets',
    categoryLabel: 'Jars & Gift Boxes',
    collectionName: 'Collector Vessels House',
    badge: 'Signature',
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'trio', label: '[Signature Trio Coffret — Edit Contents]', priceLabel: '₹ [Price]' },
      { id: 'bespoke', label: '[Corporate / Wedding Bespoke — Edit]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Assortment Duration — Edit]',
    ingredientsPlaceholder: '[Curated Multi-Fragrance Set — Editable Placeholder]',
    certificationPlaceholder: '[Gifting & Packaging Standard — Editable Placeholder]',
    originNote: 'Hand-Assembled in India · Custom Monogram Ready',
    shortDescription:
      'Suede-lined ivory and matte black presentation boxes pairing signature dhoop jars, incense, and solid brass.',
    storyDescription:
      'Created for Diwali gifting, housewarmings, wedding trousseaux, and executive hospitality, EK NAAM Luxury Gift Boxes unfold like a keepsake fragrance archive.',
    ritualGuide:
      'Includes space for a custom brass burner and paired fragrance notes; inquire via WhatsApp for ribbon and card customization.',
    fragranceArchitecture: {
      opening: 'Layered sandalwood, floral mogra & rose curation',
      heart: 'Balanced ceremonial woods & hand-rolled spices',
      lingering: 'Memorable unboxing and lasting home scent',
    },
    gallery: [
      {
        id: 'gift-1',
        src: IMG_GIFT,
        alt: 'EK NAAM Luxury Gift Box open revealing two dhoop jars, incense sleeve, and brass dish',
        viewLabel: 'Open Coffret',
        objectPosition: 'center center',
      },
      {
        id: 'gift-2',
        src: IMG_GIFT,
        alt: 'Detail of antique gold-capped jars and brass cone burner inside gift box',
        viewLabel: 'Interior Detail',
        objectPosition: '58% 60%',
        zoomScale: 1.25,
      },
      {
        id: 'gift-3',
        src: IMG_MASALA,
        alt: 'Rigid black and gold masala incense drawer box included in gifting tiers',
        viewLabel: 'Incense Box',
        objectPosition: 'center center',
      },
      {
        id: 'gift-4',
        src: IMG_FLORAL,
        alt: 'Ivory and matte black gold-foiled fragrance cylinders',
        viewLabel: 'Floral Cylinders',
        objectPosition: '36% 48%',
      },
    ],
    seoTitle: 'Luxury Incense & Dhoop Gift Boxes India — EK NAAM',
    seoDescription:
      'Order EK NAAM Luxury Gift Boxes for Diwali, weddings, and corporate gifting. Bespoke Indian dhoop and incense coffrets via WhatsApp.',
  },
  {
    id: 'prod-incense-collections',
    slug: 'premium-incense-collections',
    name: 'Premium Incense Collections',
    subtitle: 'Curated Multi-Sensory Ritual Suites',
    category: 'masala-incense',
    categoryLabel: 'Masala Incense',
    collectionName: 'Hand-Rolled Masala House',
    badge: 'Signature',
    priceLabel: '₹ [Price]',
    variants: [
      { id: 'discovery', label: '[Discovery Archive — Edit Count]', priceLabel: '₹ [Price]' },
      { id: 'sanctuary', label: '[Full Sanctuary Suite — Edit]', priceLabel: '₹ [Price]' },
    ],
    burnTimePlaceholder: '[Burn Time — Edit]',
    ingredientsPlaceholder: '[Multi-House Botanical Archive — Editable Placeholder]',
    certificationPlaceholder: '[Archive Quality Standard — Editable Placeholder]',
    originNote: 'Handcrafted in India · Complete Olfactory Suite',
    shortDescription:
      'A complete journey across EK NAAM’s woods, florals, and herbal masala incense sticks in one collector suite.',
    storyDescription:
      'Built for patrons who mark each hour of the day with a distinct scent—from morning Chandan and Herbal Batti to afternoon Masala sticks and evening Mogra & Gulab.',
    ritualGuide:
      'Rotate fragrances according to time of day, season, or meditation mood.',
    fragranceArchitecture: {
      opening: 'Morning woods & wild botanical crispness',
      heart: 'Midday masala warmth & ceremonial florals',
      lingering: 'Evening rose, jasmine & aged sandal stillness',
    },
    gallery: [
      {
        id: 'col-1',
        src: IMG_MASALA,
        alt: 'EK NAAM Premium Incense Collections hand-rolled sticks and spices',
        viewLabel: 'Collection Suite',
        objectPosition: 'center center',
      },
      {
        id: 'col-2',
        src: IMG_FLORAL,
        alt: 'Floral editions in ivory and obsidian cylinders',
        viewLabel: 'Floral Editions',
        objectPosition: 'center center',
      },
      {
        id: 'col-3',
        src: IMG_CHANDAN_JAR,
        alt: 'Sandalwood dhoop jar edition in collector suite',
        viewLabel: 'Chandan Jar',
        objectPosition: 'center center',
      },
      {
        id: 'col-4',
        src: IMG_GIFT,
        alt: 'Complete curated coffret arrangement on travertine stone',
        viewLabel: 'Archive Box',
        objectPosition: 'center center',
      },
    ],
    seoTitle: 'Premium Incense Collections | Handmade Indian Incense — EK NAAM',
    seoDescription:
      'Explore EK NAAM Premium Incense Collections featuring Chandan, Mogra, Gulab, Herbal Batti, and Masala Incense Sticks.',
  },
];

export interface CollectionHouse {
  id: string;
  name: string;
  kicker: string;
  description: string;
  targetCategory: CategorySlug;
  image: string;
  imageAlt: string;
}

export const COLLECTION_HOUSES: CollectionHouse[] = [
  {
    id: 'house-woods',
    name: 'Sacred Woods & Chandan',
    kicker: 'House I · Meditative Timber',
    description:
      'Premium Chandan Dhoop and Mysore Sandal Dhoop aged and cured for deep temple stillness.',
    targetCategory: 'chandan-dhoop',
    image: IMG_CHANDAN_JAR,
    imageAlt: 'EK NAAM Sacred Woods & Chandan Dhoop jar and sandalwood chips',
  },
  {
    id: 'house-florals',
    name: 'Temple Florals',
    kicker: 'House II · Evening Petals',
    description:
      'Mogra Dhoop and Gulab Dhoop echoing courtyard jasmine garlands and velvet damask roses.',
    targetCategory: 'floral-dhoop',
    image: IMG_FLORAL,
    imageAlt: 'EK NAAM Mogra and Gulab luxury floral incense cylinders',
  },
  {
    id: 'house-masala',
    name: 'Hand-Rolled Masala & Herbal',
    kicker: 'House III · Artisanal Craft',
    description:
      'Handmade Masala Incense Sticks, Herbal Dhoop Batti, and hand-molded Dhoop Cones.',
    targetCategory: 'masala-incense',
    image: IMG_MASALA,
    imageAlt: 'EK NAAM handmade masala incense sticks bound with cotton twine',
  },
  {
    id: 'house-coffrets',
    name: 'Dhoop Jars & Luxury Coffrets',
    kicker: 'House IV · Collector Editions',
    description:
      'Reusable matte black apothecary jars and bespoke presentation gift boxes.',
    targetCategory: 'jars-coffrets',
    image: IMG_GIFT,
    imageAlt: 'EK NAAM luxury suede-lined incense and dhoop gift box',
  },
];
