import { Locale } from '@/context/LocaleContext';

export type JacketSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export const ALL_SIZES: JacketSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export type LocalizedText = Record<Locale, string>;

export interface JacketViewAsset {
  id: string;
  label: LocalizedText;
  src: string;
}

export type CollectionKey =
  | 'atlas-heritage'
  | 'sahara-archive'
  | 'tifinagh-edition'
  | 'raw-heritage'
  | 'marrakech-atelier';

export interface JacketProduct {
  id: string;
  slug: string;
  code: string;
  /** Original brand naming preserved across all languages */
  name: string;
  collectionKey: CollectionKey;
  collectionLabel: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  price: number;
  sizes: JacketSize[];
  fabric: LocalizedText;
  craftsmanship: LocalizedText;
  colorway: LocalizedText;
  /** Transparent-background WEBP cutout suspended directly on the rail */
  cutoutImage: string;
  /** Clean full studio WEBP photograph */
  frontImage: string;
  /** Dedicated multi-image gallery belonging strictly to THIS jacket */
  views: JacketViewAsset[];
  /** Optional genuine multi-frame 360° photographic sequence */
  sequence360?: string[];
  /** Transparently distinguishes reference piece from design concept prototypes */
  mediaType: 'reference' | 'concept';
}

export const IZURAN_CONFIG = {
  brandName: 'IZURAN',
  currency: 'EUR',
  whatsappNumber: '212600000000', // Configure your official WhatsApp Business number here
  contactEmail: 'atelier@izuran.ma',
  instagramHandle: '@izuran.atelier',
  instagramUrl: 'https://instagram.com',
};

export const COLLECTIONS: { key: CollectionKey; label: LocalizedText }[] = [
  {
    key: 'atlas-heritage',
    label: { en: 'Atlas Heritage', fr: 'Héritage Atlas', ar: 'تراث الأطلس' },
  },
  {
    key: 'sahara-archive',
    label: { en: 'Sahara Archive', fr: 'Archives Sahara', ar: 'أرشيف الصحراء' },
  },
  {
    key: 'tifinagh-edition',
    label: { en: 'Tifinagh Edition', fr: 'Édition Tifinagh', ar: 'إصدار تيفيناغ' },
  },
  {
    key: 'raw-heritage',
    label: { en: 'Raw Heritage', fr: 'Héritage Brut', ar: 'التراث الخام' },
  },
  {
    key: 'marrakech-atelier',
    label: { en: 'Marrakech Atelier', fr: 'Atelier Marrakech', ar: 'أتيليه مراكش' },
  },
];

export const JACKETS: JacketProduct[] = [
  {
    id: 'original',
    slug: 'the-original',
    code: '01',
    name: 'The Original',
    collectionKey: 'atlas-heritage',
    collectionLabel: { en: 'Atlas Heritage', fr: 'Héritage Atlas', ar: 'تراث الأطلس' },
    tagline: {
      en: 'Natural woven jute with terracotta & obsidian Amazigh geometric bands.',
      fr: 'Toile de jute naturelle ornée de bandes géométriques amazighes.',
      ar: 'نسيج الجوت الطبيعي مزدان بأشرطة هندسية أمازيغية بألوان الطين والأسود.',
    },
    description: {
      en: 'The foundational silhouette of IZURAN. Crafted from heavyweight natural burlap-inspired woven jute with a structured zip front, four sculpted utility pockets, and authentic hand-loomed Amazigh geometric panels across the collar, upper sleeves, and pocket flaps.',
      fr: 'La silhouette fondatrice d’IZURAN. Confectionnée en toile de jute naturelle épaisse avec fermeture zippée structurée, quatre poches utilitaires et bandes géométriques amazighes tissées main sur le col, les manches et les poches.',
      ar: 'القطعة التأسيسية لدار IZURAN. صُممت من نسيج الجوت الطبيعي السميك بسحّاب أمامي متقن وأربعة جيوب عملية مهيكلة، وتزدان بزخارف أمازيغية هندسية منسوجة يدوياً على الياقة والأكمام وأغطية الجيوب.',
    },
    price: 490,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    fabric: {
      en: '100% heavy-gauge natural woven jute-cotton exterior · Brushed cotton twill interior lining',
      fr: 'Extérieur 100 % jute-coton tissé épais · Doublure intérieure en sergé de coton brossé',
      ar: 'نسيج خارجي 100٪ من الجوت والقطن الطبيعي السميك · بطانة داخلية ناعمة من قطن التويل',
    },
    craftsmanship: {
      en: 'Authentic Atlas wool-cotton geometric bands hand-finished with reinforced felled seams in our Marrakech atelier.',
      fr: 'Bandes géométriques de l’Atlas assemblées et finies à la main dans notre atelier de Marrakech.',
      ar: 'أشرطة هندسية منسوجة في جبال الأطلس ومُثبّتة بعناية يدوية ودرزات مقوّاة في أتيليه مراكش.',
    },
    colorway: {
      en: 'Natural Jute · Terracotta · Obsidian · Bone',
      fr: 'Jute Naturel · Terracotta · Obsidienne · Écru',
      ar: 'جوت طبيعي · طيني دافئ · أسود فحمي · عاجي',
    },
    cutoutImage: '/images/jackets/original/cutout.webp',
    frontImage: '/images/jackets/original/front.webp',
    views: [
      {
        id: 'front',
        label: { en: 'Front View', fr: 'Vue de Face', ar: 'الواجهة الأمامية' },
        src: '/images/jackets/original/front.webp',
      },
      {
        id: 'collar',
        label: { en: 'Collar Close-Up', fr: 'Détail du Col', ar: 'تفاصيل الياقة' },
        src: '/images/jackets/original/collar.webp',
      },
      {
        id: 'pockets',
        label: { en: 'Pockets & Zipper', fr: 'Poches & Zip', ar: 'الجيوب والسحّاب' },
        src: '/images/jackets/original/pockets.webp',
      },
      {
        id: 'collar-pockets',
        label: { en: 'Atelier Collar Macro', fr: 'Macro Col & Poche', ar: 'لقطة مقربة للياقة' },
        src: '/images/jackets/original/detail-01.webp',
      },
      {
        id: 'embroidery',
        label: { en: 'Amazigh Weave', fr: 'Tissage Amazigh', ar: 'النسيج الأمازيغي' },
        src: '/images/jackets/original/detail-02.webp',
      },
    ],
    mediaType: 'reference',
  },
  {
    id: 'atlas-noir',
    slug: 'atlas-noir',
    code: '02',
    name: 'Atlas Noir',
    collectionKey: 'atlas-heritage',
    collectionLabel: { en: 'Atlas Heritage', fr: 'Héritage Atlas', ar: 'تراث الأطلس' },
    tagline: {
      en: 'Deep charcoal cotton-jute tailored workwear with raw natural jute hem.',
      fr: 'Toile charbon coton-jute structurée avec bas et poignets en jute naturel.',
      ar: 'سترة داكنة من قطن الجوت الفحمي مع حواف سفلية وأكمام من الجوت الطبيعي الخام.',
    },
    description: {
      en: 'A nocturnal interpretation of High Atlas workwear. Tailored from deep matte charcoal cotton-jute canvas with a crisp stand collar, concealed front zip placket, angled welt chest pockets, and raw natural jute architectural banding along the lower hem and cuffs.',
      fr: 'Une interprétation nocturne du workwear de l’Atlas. Taillée dans une toile charbon mate coton-jute avec col officier, patte zippée dissimulée, poches poitrine inclinées et finitions en jute naturel brut.',
      ar: 'قراءة عصرية داكنة لأزياء الأطلس. صُممت بقماش قطن الجوت الفحمي المطفي مع ياقة مرتفعة أنيقة وسحّاب مخفي وجيوب صدر مائلة، تتباين برقّة مع شريط الجوت الطبيعي وتطريزات أمازيغية دقيقة.',
    },
    price: 520,
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: {
      en: '65% heavy charcoal cotton twill, 35% natural jute · Hand-stitched terracotta & bone trim',
      fr: '65 % sergé de coton charbon, 35 % jute naturel · Broderies terracotta et écru',
      ar: '65٪ قطن تويل فحمي سميك و35٪ جوت طبيعي · تطريز يدوي بلوني الطين والعاج',
    },
    craftsmanship: {
      en: 'Concealed-placket tailoring paired with fine Amazigh geometric embroidery along the shoulder yoke and cuffs.',
      fr: 'Confection à patte dissimulée et fines broderies géométriques amazighes aux épaules et poignets.',
      ar: 'خياطة متقنة بسحّاب مخفي وتطريزات هندسية أمازيغية دقيقة على الكتفين والأكمام.',
    },
    colorway: {
      en: 'Obsidian Charcoal · Raw Jute · Terracotta',
      fr: 'Charbon · Jute Brut · Terracotta',
      ar: 'فحمي داكن · جوت خام · طيني',
    },
    cutoutImage: '/images/jackets/atlas-noir/cutout.webp',
    frontImage: '/images/jackets/atlas-noir/front.webp',
    views: [
      {
        id: 'front',
        label: { en: 'Front View', fr: 'Vue de Face', ar: 'الواجهة الأمامية' },
        src: '/images/jackets/atlas-noir/front.webp',
      },
      {
        id: 'collar',
        label: { en: 'Stand Collar & Yoke', fr: 'Col Officier & Empiècement', ar: 'الياقة والكتفين' },
        src: '/images/jackets/atlas-noir/collar.webp',
      },
      {
        id: 'pockets',
        label: { en: 'Welt Pockets & Placket', fr: 'Poches Passepoilées', ar: 'الجيوب والواجهة' },
        src: '/images/jackets/atlas-noir/pockets.webp',
      },
      {
        id: 'fabric',
        label: { en: 'Charcoal & Jute Texture', fr: 'Texture Charbon & Jute', ar: 'نسيج القماش والجوت' },
        src: '/images/jackets/atlas-noir/fabric.webp',
      },
    ],
    mediaType: 'concept',
  },
  {
    id: 'sahara-edition',
    slug: 'sahara-edition',
    code: '03',
    name: 'Sahara Edition',
    collectionKey: 'sahara-archive',
    collectionLabel: { en: 'Sahara Archive', fr: 'Archives Sahara', ar: 'أرشيف الصحراء' },
    tagline: {
      en: 'Warm desert-sand linen-jute chore silhouette with carved horn buttons.',
      fr: 'Veste saharienne sable en lin-jute avec boutons en corne naturelle.',
      ar: 'سترة رملية دافئة من الكتان والجوت بياقة هادئة وأزرار طبيعية.',
    },
    description: {
      en: 'Inspired by the tranquil geometry of southern Moroccan kasbahs. Constructed from slubbed desert-sand linen-jute with a clean mandarin collar, natural carved horn closures, deep selvedge patch pockets, and tonal woven Amazigh placket tape.',
      fr: 'Inspirée par la géométrie paisible des kasbahs du sud marocain. En lin-jute sable flammé avec col mao épuré, boutons en corne naturelle et galon amazigh ton sur ton.',
      ar: 'مستلهمة من هدوء القصبات المغربية في الجنوب. مُحاكة من الكتان والجوت بلون رمال الصحراء مع ياقة دائرية بسيطة وأزرار طبيعية وجيوب واسعة وشريط أمازيغي منسوج بتدرجات ترابية ناعمة.',
    },
    price: 460,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: {
      en: '70% raw slubbed linen, 30% natural jute · Natural horn buttons',
      fr: '70 % lin brut flammé, 30 % jute naturel · Boutons en corne naturelle',
      ar: '70٪ كتان طبيعي خام و30٪ جوت · أزرار طبيعية منحوتة',
    },
    craftsmanship: {
      en: 'Unlined interior with French-bound seams for breathable structure and effortless seasonal layering.',
      fr: 'Intérieur non doublé à coutures anglaises gansées pour une tombée fluide et respirante.',
      ar: 'تشطيب داخلي بدرزات فرنسية مغلّفة تمنح السترة خفّة وانسيابية مثالية لمختلف المواسم.',
    },
    colorway: {
      en: 'Desert Sand · Ecru · Warm Ochre',
      fr: 'Sable du Désert · Écru · Ocre Doux',
      ar: 'رملي دافئ · عاجي · مغرة ناعمة',
    },
    cutoutImage: '/images/jackets/sahara-edition/cutout.webp',
    frontImage: '/images/jackets/sahara-edition/front.webp',
    views: [
      {
        id: 'front',
        label: { en: 'Front View', fr: 'Vue de Face', ar: 'الواجهة الأمامية' },
        src: '/images/jackets/sahara-edition/front.webp',
      },
      {
        id: 'collar',
        label: { en: 'Mandarin Collar', fr: 'Col Mao', ar: 'الياقة الدائرية' },
        src: '/images/jackets/sahara-edition/collar.webp',
      },
      {
        id: 'pockets',
        label: { en: 'Horn Buttons & Pockets', fr: 'Boutons & Poches', ar: 'الأزرار والجيوب' },
        src: '/images/jackets/sahara-edition/pockets.webp',
      },
      {
        id: 'fabric',
        label: { en: 'Slubbed Linen-Jute Weave', fr: 'Trame Lin-Jute', ar: 'نسيج الكتان والجوت' },
        src: '/images/jackets/sahara-edition/fabric.webp',
      },
    ],
    mediaType: 'concept',
  },
  {
    id: 'tifinagh-signature',
    slug: 'tifinagh-signature',
    code: '04',
    name: 'Tifinagh Signature',
    collectionKey: 'tifinagh-edition',
    collectionLabel: { en: 'Tifinagh Edition', fr: 'Édition Tifinagh', ar: 'إصدار تيفيناغ' },
    tagline: {
      en: 'Boxy structured overshirt with hand-embroidered Tifinagh emblem.',
      fr: 'Surchemise structurée ornée d’un emblème Tifinagh brodé au point de chaînette.',
      ar: 'سترة عصرية بقصّة مربّعة مهيكلة ورمز تيفيناغ مطرّز يدوياً على الصدر.',
    },
    description: {
      en: 'Cut in a contemporary boxy overshirt silhouette with brushed bronze snap hardware, dual asymmetric utility pockets, and a distinctive bone-cream chain-stitched Amazigh Tifinagh emblem on the chest.',
      fr: 'Coupe contemporaine boxy agrémentée de pressions en bronze brossé, poches asymétriques et d’un emblème amazigh Tifinagh brodé couleur écru sur la poitrine.',
      ar: 'بقصّة عصرية متوازنة وأزرار كبس من البرونز المصقول وجيوب غير متماثلة، يزيّنها شعار أمازيغي مستوحى من حروف تيفيناغ مطرّز بخيط عاجي بارز على الصدر.',
    },
    price: 510,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: {
      en: '100% heavy garment-dyed cotton-jute basketweave · Brushed bronze hardware',
      fr: '100 % coton-jute natté teint en pièce · Pressions en bronze brossé',
      ar: '100٪ نسيج قطن الجوت المصبوغ بالكامل · أزرار برونزية مصقولة',
    },
    craftsmanship: {
      en: 'Chain-stitched geometric emblem embroidered directly onto the chest panel with woven collar interior tape.',
      fr: 'Broderie au point de chaînette réalisée directement sur le panneau poitrine et galon intérieur au col.',
      ar: 'تطريز غرزة السلسلة مباشرةً على الصدر مع شريط هندسي داخلي يزيّن الياقة والأكمام.',
    },
    colorway: {
      en: 'Deep Earth · Bone Cream · Antique Bronze',
      fr: 'Terre Profonde · Écru · Bronze Antique',
      ar: 'أخضر داكن عميق · عاجي · برونز عتيق',
    },
    cutoutImage: '/images/jackets/tifinagh-signature/cutout.webp',
    frontImage: '/images/jackets/tifinagh-signature/front.webp',
    views: [
      {
        id: 'front',
        label: { en: 'Front View', fr: 'Vue de Face', ar: 'الواجهة الأمامية' },
        src: '/images/jackets/tifinagh-signature/front.webp',
      },
      {
        id: 'collar',
        label: { en: 'Collar & Emblem', fr: 'Col & Emblème', ar: 'الياقة وشعار تيفيناغ' },
        src: '/images/jackets/tifinagh-signature/collar.webp',
      },
      {
        id: 'pockets',
        label: { en: 'Bronze Snaps & Pockets', fr: 'Pressions & Poches', ar: 'الأزرار البرونزية والجيوب' },
        src: '/images/jackets/tifinagh-signature/pockets.webp',
      },
      {
        id: 'fabric',
        label: { en: 'Basketweave Texture', fr: 'Texture Nattée', ar: 'تفاصيل نسيج القماش' },
        src: '/images/jackets/tifinagh-signature/fabric.webp',
      },
    ],
    mediaType: 'concept',
  },
  {
    id: 'raw-heritage',
    slug: 'raw-heritage',
    code: '05',
    name: 'Raw Heritage',
    collectionKey: 'raw-heritage',
    collectionLabel: { en: 'Raw Heritage', fr: 'Héritage Brut', ar: 'التراث الخام' },
    tagline: {
      en: 'Oversized drop-shoulder raw burlap blouson with woven kilim panels.',
      fr: 'Blouson oversize en jute brut rehaussé d’empiècements kilim tissés main.',
      ar: 'سترة واسعة الأكتاف من الجوت الخام تتخللها ألواح كليم مغربي منسوج يدوياً.',
    },
    description: {
      en: 'A bold contemporary streetwear volume rooted in raw materiality. Features an oversized drop-shoulder blouson cut in coarse natural burlap-jute juxtaposed with generous handwoven Moroccan kilim textile panels across the shoulders and forearms.',
      fr: 'Un volume streetwear contemporain ancré dans la matière brute. Épaules tombantes en toile de jute épaisse associées à de généreux panneaux de kilim marocain tissé main.',
      ar: 'حجم عصري جريء يحتفي بصدق الخامة. تتميز بقصّة واسعة الأكتاف من قماش الجوت الخشن مع ألواح عريضة من الكليم المغربي المنسوج يدوياً على الكتفين والذراعين.',
    },
    price: 580,
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: {
      en: 'Coarse natural burlap-jute shell · Authentic handwoven Moroccan wool-cotton kilim panels',
      fr: 'Toile de jute naturelle brute · Panneaux authentiques de kilim marocain laine et coton',
      ar: 'قماش جوت طبيعي خشن · ألواح كليم مغربي أصيل من الصوف والقطن المنسوج يدوياً',
    },
    craftsmanship: {
      en: 'Because every kilim weave carries subtle loom variations, each Raw Heritage blouson is subtly one of a kind.',
      fr: 'Chaque tissage kilim présentant de subtiles variations artisanales, chaque pièce est singulière.',
      ar: 'نظراً للطابع اليدوي لنسيج الكليم، تحمل كل سترة تفاصيل نسج فريدة لا تتكرر.',
    },
    colorway: {
      en: 'Raw Burlap · Terracotta Kilim · Charcoal',
      fr: 'Jute Brut · Kilim Terracotta · Charbon',
      ar: 'جوت خام · كليم طيني · فحمي',
    },
    cutoutImage: '/images/jackets/raw-heritage/cutout.webp',
    frontImage: '/images/jackets/raw-heritage/front.webp',
    views: [
      {
        id: 'front',
        label: { en: 'Front View', fr: 'Vue de Face', ar: 'الواجهة الأمامية' },
        src: '/images/jackets/raw-heritage/front.webp',
      },
      {
        id: 'collar',
        label: { en: 'Kilim Shoulder Yoke', fr: 'Empiècement Kilim', ar: 'كتف الكليم المنسوج' },
        src: '/images/jackets/raw-heritage/collar.webp',
      },
      {
        id: 'pockets',
        label: { en: 'Storm Flap & Body', fr: 'Rabat & Coupe', ar: 'تفاصيل الواجهة والقصّة' },
        src: '/images/jackets/raw-heritage/pockets.webp',
      },
      {
        id: 'fabric',
        label: { en: 'Raw Burlap & Sleeve Kilim', fr: 'Jute Brut & Manches', ar: 'نسيج الجوت والكليم' },
        src: '/images/jackets/raw-heritage/fabric.webp',
      },
    ],
    mediaType: 'concept',
  },
  {
    id: 'atlas-experimental',
    slug: 'atlas-experimental',
    code: '06',
    name: 'Atlas Experimental',
    collectionKey: 'marrakech-atelier',
    collectionLabel: { en: 'Marrakech Atelier', fr: 'Atelier Marrakech', ar: 'أتيليه مراكش' },
    tagline: {
      en: 'Tailored wool suiting sleeves paired with an Amazigh tapestry bodice.',
      fr: 'Manches tailleur en laine associées à un buste en tapisserie amazighe.',
      ar: 'توليفة معمارية بين أكمام الصوف المفصّل وصدرية من النسيج الأمازيغي المطرّز.',
    },
    description: {
      en: 'Our most architectural atelier construction. Combines structured espresso-charcoal wool suiting sleeves and notched lapels with a handwoven natural jute and terracotta Amazigh tapestry bodice and asymmetrical pocket flaps.',
      fr: 'Notre construction d’atelier la plus architecturale. Associe des manches et revers en laine espresso à un buste en tapisserie amazighe tissée main.',
      ar: 'أكثر قطع أتيليه مراكش جرأةً وبناءً معمارياً؛ تجمع بين أكمام وياقة من صوف البدلات الداكن وصدرية منسوجة يدوياً من الجوت والنقوش الأمازيغية الدافئة مع جيوب غير متماثلة.',
    },
    price: 680,
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: {
      en: 'Virgin wool suiting sleeves & lapels · Handwoven jute-wool Amazigh tapestry bodice',
      fr: 'Manches et revers en laine vierge · Buste en tapisserie amazighe jute et laine',
      ar: 'أكمام وياقة من الصوف الخالص · صدرية منسوجة يدوياً من الجوت والصوف الأمازيغي',
    },
    craftsmanship: {
      en: 'Over 28 hours of combined traditional loom weaving and hand-tailoring in Marrakech.',
      fr: 'Plus de 28 heures combinées de tissage traditionnel et de confection tailleur à Marrakech.',
      ar: 'تستغرق أكثر من 28 ساعة من النسيج التقليدي والخياطة اليدوية المتقنة في مراكش.',
    },
    colorway: {
      en: 'Espresso Wool · Terracotta Tapestry · Ochre',
      fr: 'Laine Espresso · Tapisserie Terracotta · Ocre',
      ar: 'صوف إسبريسو · نسيج طيني · مغرة دافئة',
    },
    cutoutImage: '/images/jackets/atlas-experimental/cutout.webp',
    frontImage: '/images/jackets/atlas-experimental/front.webp',
    views: [
      {
        id: 'front',
        label: { en: 'Front View', fr: 'Vue de Face', ar: 'الواجهة الأمامية' },
        src: '/images/jackets/atlas-experimental/front.webp',
      },
      {
        id: 'collar',
        label: { en: 'Notched Wool Lapels', fr: 'Revers en Laine', ar: 'ياقة الصوف المفصّل' },
        src: '/images/jackets/atlas-experimental/collar.webp',
      },
      {
        id: 'pockets',
        label: { en: 'Tapestry & Pocket Flaps', fr: 'Tapisserie & Poches', ar: 'النسيج والجيوب' },
        src: '/images/jackets/atlas-experimental/pockets.webp',
      },
      {
        id: 'fabric',
        label: { en: 'Wool & Tapestry Contrast', fr: 'Contraste Laine & Tapisserie', ar: 'تباين الصوف والنسيج' },
        src: '/images/jackets/atlas-experimental/fabric.webp',
      },
    ],
    mediaType: 'concept',
  },
];
