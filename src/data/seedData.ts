import { BrandSettings, Collection, Product } from '@/types/brand';

export const SEED_COLLECTIONS: Collection[] = [
  {
    id: 'col-atlas-origins',
    slug: 'atlas-origins',
    name: 'Atlas Origins',
    season: 'Edition I · Signature',
    description:
      'Architectural outerwear crafted from raw woven jute and hand-loomed Moroccan Amazigh geometric textiles.',
    coverImage: '/images/jackets/model-01-front.jpg',
  },
  {
    id: 'col-architectural-craft',
    slug: 'architectural-craft',
    name: 'Architectural Craft',
    season: 'Edition II · Atelier Studies',
    description:
      'Sculptural silhouettes exploring contrasts between dark tailored wool, desert linen, and ancestral geometric motifs.',
    coverImage: '/images/jackets/model-06-front.jpg',
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    slug: 'the-original',
    modelCode: 'MODEL 01',
    name: 'The Original',
    subtitle: 'Raw Jute & Terracotta Amazigh Four-Pocket Jacket',
    collectionId: 'col-atlas-origins',
    price: 490,
    description:
      'The foundational silhouette of Maison Izuran. Cut from heavyweight natural burlap-inspired woven jute with a structured zip front, four architectural utility pockets, and authentic hand-loomed Amazigh geometric panels across the collar, cuffs, upper sleeves, and pocket flaps.',
    colorway: 'Natural Jute / Terracotta / Charcoal / Bone',
    fabricComposition:
      '100% heavy-gauge natural woven jute-cotton exterior · Breathable brushed cotton twill interior lining · Handwoven Atlas wool-cotton trim',
    craftsmanshipNotes:
      'Each geometric Amazigh textile band is hand-loomed by partner women’s weaving cooperatives in the High Atlas and hand-finished in our Marrakech atelier with reinforced felled seams.',
    shippingNotes:
      'Complimentary express DHL international delivery to Europe, North America, and worldwide (4–7 business days).',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    stockBySize: { XS: 2, S: 4, M: 5, L: 4, XL: 3, XXL: 1 },
    availabilityStatus: 'made_to_order',
    featured: true,
    isLimitedEdition: true,
    limitedQuantity: null, // Only shown if configured by administrator
    mediaStatus: 'reference',
    mainImage: '/images/jackets/model-01-front.jpg',
    gallery: {
      front: '/images/jackets/model-01-front.jpg',
      collar: '/images/details/collar-pocket.jpg',
      embroidery: '/images/details/craft-embroidery.jpg',
    },
    sequence360: [],
    accentHex: '#A84D32',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'prod-02',
    slug: 'atlas-noir',
    modelCode: 'MODEL 02',
    name: 'Atlas Noir',
    subtitle: 'Charcoal Workwear Silhouette with Raw Jute Hem',
    collectionId: 'col-atlas-origins',
    price: 520,
    description:
      'A nocturnal reinterpretation of Atlas workwear. Tailored from deep matte charcoal cotton-jute canvas with a structured stand collar, concealed front zip, angled welt chest pockets, and raw natural jute architectural banding at the hem and cuffs.',
    colorway: 'Obsidian Charcoal / Raw Jute / Burnt Terracotta',
    fabricComposition:
      '65% heavy charcoal cotton twill, 35% natural jute · Subtle terracotta & bone hand-embroidery',
    craftsmanshipNotes:
      'Precision concealed-placket construction paired with micro-scale Amazigh geometric embroidery along the shoulder yoke and cuff edges.',
    shippingNotes:
      'Dispatched in a reusable raw-cotton Izuran garment bag with worldwide tracked courier delivery.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    stockBySize: { S: 3, M: 4, L: 3, XL: 2 },
    availabilityStatus: 'made_to_order',
    featured: true,
    isLimitedEdition: false,
    limitedQuantity: null,
    mediaStatus: 'prototype',
    mainImage: '/images/jackets/model-02-front.jpg',
    gallery: {
      front: '/images/jackets/model-02-front.jpg',
    },
    sequence360: [],
    accentHex: '#24231F',
    createdAt: '2026-01-12T10:00:00Z',
  },
  {
    id: 'prod-03',
    slug: 'sahara-edition',
    modelCode: 'MODEL 03',
    name: 'Sahara Archive',
    subtitle: 'Minimalist Sand Silhouette with Asymmetric Textile Placement',
    collectionId: 'col-atlas-origins',
    price: 460,
    description:
      'Inspired by the quiet geometry of southern Moroccan kasbahs. Constructed from slubbed desert-sand linen-jute with a clean mandarin collar, natural horn buttons, deep selvedge patch pockets, and tonal woven Amazigh placket tape.',
    colorway: 'Warm Desert Sand / Ecru / Ochre',
    fabricComposition:
      '70% raw slubbed linen, 30% natural jute · Natural carved horn closures',
    craftsmanshipNotes:
      'Unlined interior with French-bound seams for effortless seasonal layering and breathable structure.',
    shippingNotes:
      'Complimentary express international shipping with duties transparency.',
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockBySize: { XS: 2, S: 3, M: 4, L: 3, XL: 2 },
    availabilityStatus: 'made_to_order',
    featured: true,
    isLimitedEdition: false,
    limitedQuantity: null,
    mediaStatus: 'prototype',
    mainImage: '/images/jackets/model-03-front.jpg',
    gallery: {
      front: '/images/jackets/model-03-front.jpg',
    },
    sequence360: [],
    accentHex: '#C5A77D',
    createdAt: '2026-01-15T10:00:00Z',
  },
  {
    id: 'prod-04',
    slug: 'tifinagh-signature',
    modelCode: 'MODEL 04',
    name: 'Tifinagh Signature',
    subtitle: 'Deep Forest Boxy Overshirt with Embroidered Emblem',
    collectionId: 'col-architectural-craft',
    price: 510,
    description:
      'Finished in Maison Izuran’s signature Deep Forest dye. A boxy, contemporary overshirt silhouette featuring brushed bronze snap hardware, asymmetric utility pockets, and a prominent hand-embroidered Tifinagh-inspired geometric emblem.',
    colorway: 'Deep Forest / Bone Cream / Antique Bronze',
    fabricComposition:
      '100% heavy garment-dyed cotton-jute basketweave · Brushed bronze hardware',
    craftsmanshipNotes:
      'Chain-stitched bone-cream emblem embroidered directly onto the chest panel, complemented by hidden interior geometric collar tape.',
    shippingNotes:
      'Express tracked international shipping in custom architectural packaging.',
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stockBySize: { S: 2, M: 3, L: 3, XL: 2, XXL: 1 },
    availabilityStatus: 'made_to_order',
    featured: true,
    isLimitedEdition: true,
    limitedQuantity: null,
    mediaStatus: 'prototype',
    mainImage: '/images/jackets/model-04-front.jpg',
    gallery: {
      front: '/images/jackets/model-04-front.jpg',
    },
    sequence360: [],
    accentHex: '#183D30',
    createdAt: '2026-01-18T10:00:00Z',
  },
  {
    id: 'prod-05',
    slug: 'raw-heritage',
    modelCode: 'MODEL 05',
    name: 'Raw Heritage',
    subtitle: 'Oversized Drop-Shoulder Kilim Panelled Blouson',
    collectionId: 'col-architectural-craft',
    price: 580,
    description:
      'A bold contemporary streetwear volume rooted in raw materiality. Features an oversized drop-shoulder blouson cut in coarse natural burlap-jute, juxtaposed with generous handwoven kilim panels across the shoulders and forearms.',
    colorway: 'Raw Burlap / Terracotta Kilim / Charcoal',
    fabricComposition:
      'Coarse natural burlap-jute body · Authentic handwoven wool-cotton Moroccan kilim panels',
    craftsmanshipNotes:
      'Because every kilim weave carries subtle artisan variations, no two Raw Heritage blousons share an identical pattern placement.',
    shippingNotes:
      'Individually numbered inside the woven neck label. Worldwide express courier included.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    stockBySize: { S: 2, M: 3, L: 2, XL: 1 },
    availabilityStatus: 'limited',
    featured: true,
    isLimitedEdition: true,
    limitedQuantity: null,
    mediaStatus: 'prototype',
    mainImage: '/images/jackets/model-05-front.jpg',
    gallery: {
      front: '/images/jackets/model-05-front.jpg',
    },
    sequence360: [],
    accentHex: '#A84D32',
    createdAt: '2026-01-20T10:00:00Z',
  },
  {
    id: 'prod-06',
    slug: 'limited-craft',
    modelCode: 'MODEL 06',
    name: 'Atlas Experimental',
    subtitle: 'Architectural Wool & Woven Amazigh Tapestry Construction',
    collectionId: 'col-architectural-craft',
    price: 680,
    description:
      'Our most experimental atelier piece. Merges Savile-inspired charcoal-brown wool suiting sleeves and notched lapels with a handwoven natural jute and terracotta tapestry bodice, finished with raw ecru pick-stitching and sculptural asymmetrical flaps.',
    colorway: 'Espresso Charcoal Wool / Terracotta Tapestry / Ochre',
    fabricComposition:
      'Virgin wool suiting sleeves & lapels · Handwoven jute-wool Amazigh tapestry bodice · Cupro lining',
    craftsmanshipNotes:
      'Requires over 28 hours of combined loom weaving and hand-tailoring in Marrakech.',
    shippingNotes:
      'Delivered with a signed atelier certificate and bespoke cotton garment cover.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    stockBySize: { S: 1, M: 2, L: 2, XL: 1 },
    availabilityStatus: 'limited',
    featured: true,
    isLimitedEdition: true,
    limitedQuantity: null,
    mediaStatus: 'prototype',
    mainImage: '/images/jackets/model-06-front.jpg',
    gallery: {
      front: '/images/jackets/model-06-front.jpg',
    },
    sequence360: [],
    accentHex: '#853923',
    createdAt: '2026-01-22T10:00:00Z',
  },
];

export const SEED_SETTINGS: BrandSettings = {
  brandName: 'IZURAN',
  tagline: 'Moroccan Craft. Contemporary Identity.',
  atelierLocation: 'Marrakech & High Atlas, Morocco',
  whatsappNumber: '', // Intentionally blank until configured by the administrator in Admin Settings
  contactEmail: 'atelier@izuran.ma',
  instagramUrl: 'https://instagram.com',
  instagramHandle: '@izuran.atelier',
  currency: 'EUR',
  shippingSummary:
    'Worldwide tracked express courier from Marrakech (4–7 business days to Europe & North America).',
  returnsPolicy:
    '14-day unworn exchange or atelier adjustment guarantee on all standard sizes.',
  socialGallery: [
    {
      id: 'soc-1',
      imageUrl: '/images/jackets/model-01-front.jpg',
      caption: 'Model 01 — The Original. Natural woven jute & High Atlas geometric weave.',
      linkUrl: 'https://instagram.com',
      tag: 'MODEL 01',
    },
    {
      id: 'soc-2',
      imageUrl: '/images/details/craft-embroidery.jpg',
      caption: 'Hand-stitched Amazigh motifs on raw burlap-jute grain.',
      linkUrl: 'https://instagram.com',
      tag: 'ATELIER CRAFT',
    },
    {
      id: 'soc-3',
      imageUrl: '/images/jackets/model-02-front.jpg',
      caption: 'Atlas Noir concept study — charcoal canvas meets raw jute.',
      linkUrl: 'https://instagram.com',
      tag: 'ATLAS NOIR',
    },
    {
      id: 'soc-4',
      imageUrl: '/images/jackets/model-04-front.jpg',
      caption: 'Tifinagh Signature — Deep Forest dye & bone chain-stitch.',
      linkUrl: 'https://instagram.com',
      tag: 'TIFINAGH',
    },
    {
      id: 'soc-5',
      imageUrl: '/images/jackets/model-05-front.jpg',
      caption: 'Raw Heritage — oversized contemporary proportions with kilim panels.',
      linkUrl: 'https://instagram.com',
      tag: 'RAW HERITAGE',
    },
    {
      id: 'soc-6',
      imageUrl: '/images/jackets/model-06-front.jpg',
      caption: 'Limited Craft — tailored wool suiting meets woven Moroccan tapestry.',
      linkUrl: 'https://instagram.com',
      tag: 'LIMITED CRAFT',
    },
  ],
};
