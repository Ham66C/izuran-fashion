export type JacketSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export const ALL_SIZES: JacketSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export interface JacketViewAsset {
  id: string;
  label: string;
  src: string;
}

export interface JacketProduct {
  id: string;
  slug: string;
  code: string;
  name: string;
  collection: string;
  tagline: string;
  description: string;
  price: number;
  sizes: JacketSize[];
  fabric: string;
  craftsmanship: string;
  colorway: string;
  /** Transparent-background WEBP cutout suspended directly from the hanger on the rail */
  cutoutImage: string;
  /** Clean full studio WEBP photograph */
  frontImage: string;
  /** Genuine available photographic views only (no duplicated or placeholder angles) */
  views: JacketViewAsset[];
  /** Optional true multi-frame 360° photographic sequence (when 6+ real angle photos are added) */
  sequence360?: string[];
  isOriginalReference?: boolean;
}

/**
 * Centralized IZURAN brand & WhatsApp configuration.
 * Replace `whatsappNumber` with your real international WhatsApp Business number (digits only, e.g. '212600000000').
 */
export const IZURAN_CONFIG = {
  brandName: 'IZURAN',
  location: 'Marrakech & High Atlas, Morocco',
  currency: 'EUR',
  whatsappNumber: '212600000000', // Configure your official WhatsApp Business number here
  contactEmail: 'atelier@izuran.ma',
  instagramHandle: '@izuran.atelier',
  instagramUrl: 'https://instagram.com',
  shippingNote: 'Worldwide tracked express courier from Marrakech (4–7 business days).',
};

export const JACKETS: JacketProduct[] = [
  {
    id: 'original',
    slug: 'the-original',
    code: '01',
    name: 'The Original',
    collection: 'Atlas Origins',
    tagline: 'Natural woven jute with terracotta & obsidian Amazigh geometric bands.',
    description:
      'Our foundational silhouette. Crafted from heavyweight natural burlap-inspired woven jute with a structured zip front, four sculpted utility pockets, and authentic hand-loomed Amazigh geometric textiles across the collar, sleeves, and pocket flaps.',
    price: 490,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    fabric: '100% heavy-gauge natural woven jute-cotton · Soft brushed cotton twill lining',
    craftsmanship:
      'Hand-loomed Atlas wool-cotton geometric trim finished with reinforced felled seams in our Marrakech atelier.',
    colorway: 'Natural Jute · Terracotta · Obsidian · Bone',
    cutoutImage: '/images/jackets/original/cutout.webp',
    frontImage: '/images/jackets/original/front.webp',
    views: [
      { id: 'front', label: 'Front View', src: '/images/jackets/original/front.webp' },
      { id: 'detail-01', label: 'Collar & Pocket Detail', src: '/images/jackets/original/detail-01.webp' },
      { id: 'detail-02', label: 'Amazigh Embroidery', src: '/images/jackets/original/detail-02.webp' },
    ],
    isOriginalReference: true,
  },
  {
    id: 'atlas-noir',
    slug: 'atlas-noir',
    code: '02',
    name: 'Atlas Noir',
    collection: 'Atlas Origins',
    tagline: 'Deep charcoal cotton-jute tailored workwear with raw natural jute hem.',
    description:
      'A nocturnal study in Moroccan craftsmanship. Cut in heavyweight matte charcoal cotton-jute canvas with a structured stand collar, concealed placket, angled welt chest pockets, and raw natural jute architectural banding along the hem and cuffs.',
    price: 520,
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: '65% heavy charcoal cotton twill, 35% natural jute · Hand-stitched terracotta & bone trim',
    craftsmanship:
      'Concealed-placket tailoring paired with fine Amazigh geometric embroidery along the shoulder yoke and cuffs.',
    colorway: 'Obsidian Charcoal · Raw Jute · Terracotta',
    cutoutImage: '/images/jackets/atlas-noir/cutout.webp',
    frontImage: '/images/jackets/atlas-noir/front.webp',
    views: [
      { id: 'front', label: 'Front View', src: '/images/jackets/atlas-noir/front.webp' },
    ],
  },
  {
    id: 'sahara-edition',
    slug: 'sahara-edition',
    code: '03',
    name: 'Sahara Edition',
    collection: 'Atlas Origins',
    tagline: 'Warm desert-sand linen-jute chore silhouette with horn buttons.',
    description:
      'Inspired by the quiet geometry of southern Moroccan kasbahs. Tailored from slubbed desert-sand linen-jute with a clean mandarin collar, natural carved horn closures, deep selvedge patch pockets, and tonal woven Amazigh placket tape.',
    price: 460,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '70% raw slubbed linen, 30% natural jute · Natural horn buttons',
    craftsmanship:
      'Unlined interior with French-bound seams for breathable structure and effortless seasonal layering.',
    colorway: 'Desert Sand · Ecru · Warm Ochre',
    cutoutImage: '/images/jackets/sahara-edition/cutout.webp',
    frontImage: '/images/jackets/sahara-edition/front.webp',
    views: [
      { id: 'front', label: 'Front View', src: '/images/jackets/sahara-edition/front.webp' },
    ],
  },
  {
    id: 'tifinagh-signature',
    slug: 'tifinagh-signature',
    code: '04',
    name: 'Tifinagh Signature',
    collection: 'Atelier Studies',
    tagline: 'Boxy structured overshirt with hand-embroidered Tifinagh emblem.',
    description:
      'Cut in a contemporary boxy overshirt silhouette with brushed bronze snap hardware, dual asymmetric utility pockets, and a distinctive bone-cream chain-stitched Amazigh Tifinagh emblem on the chest.',
    price: 510,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: '100% heavy garment-dyed cotton-jute basketweave · Brushed bronze hardware',
    craftsmanship:
      'Chain-stitched geometric emblem embroidered directly onto the chest panel with woven collar interior tape.',
    colorway: 'Deep Earth · Bone Cream · Antique Bronze',
    cutoutImage: '/images/jackets/tifinagh-signature/cutout.webp',
    frontImage: '/images/jackets/tifinagh-signature/front.webp',
    views: [
      { id: 'front', label: 'Front View', src: '/images/jackets/tifinagh-signature/front.webp' },
    ],
  },
  {
    id: 'raw-heritage',
    slug: 'raw-heritage',
    code: '05',
    name: 'Raw Heritage',
    collection: 'Atelier Studies',
    tagline: 'Oversized drop-shoulder raw burlap blouson with woven kilim panels.',
    description:
      'A bold contemporary streetwear volume rooted in raw materiality. Features an oversized drop-shoulder cut in coarse natural burlap-jute juxtaposed with generous handwoven Moroccan kilim textile panels across the shoulders and sleeves.',
    price: 580,
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Coarse natural burlap-jute shell · Handwoven Moroccan wool-cotton kilim panels',
    craftsmanship:
      'Every kilim panel carries subtle loom variations, making each Raw Heritage blouson subtly one of a kind.',
    colorway: 'Raw Burlap · Terracotta Kilim · Charcoal',
    cutoutImage: '/images/jackets/raw-heritage/cutout.webp',
    frontImage: '/images/jackets/raw-heritage/front.webp',
    views: [
      { id: 'front', label: 'Front View', src: '/images/jackets/raw-heritage/front.webp' },
    ],
  },
  {
    id: 'atlas-experimental',
    slug: 'atlas-experimental',
    code: '06',
    name: 'Atlas Experimental',
    collection: 'Atelier Studies',
    tagline: 'Tailored wool suiting sleeves paired with Amazigh tapestry bodice.',
    description:
      'Our most architectural atelier construction. Combines structured espresso-charcoal wool suiting sleeves and notched lapels with a handwoven natural jute and terracotta Amazigh tapestry bodice and asymmetrical pocket flaps.',
    price: 680,
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Virgin wool suiting sleeves & lapels · Handwoven jute-wool Amazigh tapestry bodice',
    craftsmanship:
      'Over 28 hours of combined traditional loom weaving and hand-tailoring in Marrakech.',
    colorway: 'Espresso Wool · Terracotta Tapestry · Ochre',
    cutoutImage: '/images/jackets/atlas-experimental/cutout.webp',
    frontImage: '/images/jackets/atlas-experimental/front.webp',
    views: [
      { id: 'front', label: 'Front View', src: '/images/jackets/atlas-experimental/front.webp' },
    ],
  },
];
