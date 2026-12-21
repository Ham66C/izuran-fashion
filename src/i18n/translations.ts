import { Locale } from '@/types/brand';

export interface TranslationDictionary {
  nav: {
    collections: string;
    shop: string;
    heritage: string;
    craftsmanship: string;
    contact: string;
    admin: string;
    whatsapp: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    description: string;
    exploreCta: string;
    storyCta: string;
  };
  rail: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hint: string;
    viewDetails: string;
  };
  collection: {
    eyebrow: string;
    title: string;
    all: string;
  };
  heritage: {
    eyebrow: string;
    title: string;
    body1: string;
    body2: string;
  };
  details: {
    eyebrow: string;
    title: string;
  };
  worn: {
    eyebrow: string;
    title: string;
  };
  limited: {
    eyebrow: string;
    title: string;
    body: string;
  };
  process: {
    eyebrow: string;
    title: string;
    steps: { num: string; title: string; desc: string }[];
  };
  product: {
    selectSize: string;
    sizeGuide: string;
    quantity: string;
    orderWhatsapp: string;
    sizeRequired: string;
    fabricCraft: string;
    shipping: string;
    backToCollection: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    nav: {
      collections: 'Collections',
      shop: 'Shop',
      heritage: 'Our Heritage',
      craftsmanship: 'Craftsmanship',
      contact: 'Contact',
      admin: 'Atelier Admin',
      whatsapp: 'WhatsApp',
    },
    hero: {
      eyebrow: 'MAISON IZURAN · MARRAKECH',
      headline: 'WEAR YOUR HERITAGE.',
      subtitle: 'Moroccan Craft. Contemporary Identity.',
      description:
        'Discover a new expression of Moroccan craftsmanship through exclusive jackets inspired by Amazigh heritage.',
      exploreCta: 'EXPLORE COLLECTION',
      storyCta: 'OUR STORY',
    },
    rail: {
      eyebrow: 'INTERACTIVE SHOWROOM',
      title: 'The Hanging Exhibition',
      subtitle:
        'Move across the metallic rail to inspect each silhouette. Select any hanging jacket to enter the 360° atelier viewer.',
      hint: 'Hover to draw forward · Drag or scroll rail · Click to inspect',
      viewDetails: 'View Details',
    },
    collection: {
      eyebrow: 'THE COLLECTION',
      title: 'Six Original Silhouettes',
      all: 'All Pieces',
    },
    heritage: {
      eyebrow: 'OUR HERITAGE',
      title: 'Woven in the High Atlas. Tailored for the World.',
      body1:
        'IZURAN — meaning "Roots" in Tamazight — bridges centuries of Amazigh textile symbolism with modern architectural outerwear. Every diamond, chevron, and stepped border carries ancestral meaning passed down through generations of Moroccan weavers.',
      body2:
        'We pair raw, tactile natural jute and heavyweight canvas with authentic hand-loomed geometric bands, creating collectible garments that age with character and honor their origin without nostalgia.',
    },
    details: {
      eyebrow: 'THE DETAILS',
      title: 'Materiality & Construction',
    },
    worn: {
      eyebrow: 'WORN DIFFERENTLY',
      title: 'Contemporary Moroccan Architecture',
    },
    limited: {
      eyebrow: 'LIMITED EDITION',
      title: 'Small-Batch Atelier Releases',
      body: 'Every handwoven Amazigh panel is produced in small batches. Editions are strictly controlled by our Marrakech studio and never mass-reproduced.',
    },
    process: {
      eyebrow: 'HOW TO ACQUIRE',
      title: 'The Atelier Ordering Process',
      steps: [
        { num: '01', title: 'DISCOVER YOUR JACKET', desc: 'Explore the hanging exhibition and inspect fabric construction in detail.' },
        { num: '02', title: 'SELECT YOUR SIZE', desc: 'Choose your fit using our architectural measurement guide.' },
        { num: '03', title: 'ORDER VIA WHATSAPP', desc: 'Launch a pre-filled direct conversation with our Marrakech atelier.' },
        { num: '04', title: 'CONFIRM YOUR ORDER', desc: 'Our team confirms availability, tailoring notes, and shipping.' },
        { num: '05', title: 'RECEIVE YOUR PACKAGE', desc: 'Tracked express international delivery in custom cotton packaging.' },
      ],
    },
    product: {
      selectSize: 'Select Size',
      sizeGuide: 'Size Guide',
      quantity: 'Quantity',
      orderWhatsapp: 'ORDER VIA WHATSAPP',
      sizeRequired: 'Please select a size before ordering.',
      fabricCraft: 'Fabric & Craftsmanship',
      shipping: 'Shipping & Atelier Care',
      backToCollection: 'Back to Showroom',
    },
  },
  fr: {
    nav: {
      collections: 'Collections',
      shop: 'Boutique',
      heritage: 'Notre Héritage',
      craftsmanship: 'Savoir-Faire',
      contact: 'Contact',
      admin: 'Admin Atelier',
      whatsapp: 'WhatsApp',
    },
    hero: {
      eyebrow: 'MAISON IZURAN · MARRAKECH',
      headline: 'PORTEZ VOTRE HÉRITAGE.',
      subtitle: 'Savoir-Faire Marocain. Identité Contemporaine.',
      description:
        'Découvrez une nouvelle expression de l’artisanat marocain à travers des vestes exclusives inspirées du patrimoine amazigh.',
      exploreCta: 'EXPLORER LA COLLECTION',
      storyCta: 'NOTRE HISTOIRE',
    },
    rail: {
      eyebrow: 'SHOWROOM INTERACTIF',
      title: 'L’Exposition Suspendue',
      subtitle:
        'Parcourez le portant métallique pour examiner chaque silhouette. Cliquez sur une veste pour ouvrir la vue atelier 360°.',
      hint: 'Survolez pour approcher · Faites glisser · Cliquez pour inspecter',
      viewDetails: 'Voir les Détails',
    },
    collection: {
      eyebrow: 'LA COLLECTION',
      title: 'Six Silhouettes Originales',
      all: 'Toutes les Pièces',
    },
    heritage: {
      eyebrow: 'NOTRE HÉRITAGE',
      title: 'Tissé dans le Haut Atlas. Coupé pour le Monde.',
      body1:
        'IZURAN — qui signifie « Racines » en tamazight — relie des siècles de symbolisme textile amazigh au vêtement architectural contemporain.',
      body2:
        'Nous associons la toile de jute naturelle brute à d’authentiques bandes géométriques tissées à la main à Marrakech.',
    },
    details: {
      eyebrow: 'LES DÉTAILS',
      title: 'Matière & Construction',
    },
    worn: {
      eyebrow: 'PORTÉ AUTREMENT',
      title: 'Architecture Marocaine Contemporaine',
    },
    limited: {
      eyebrow: 'ÉDITION LIMITÉE',
      title: 'Séries d’Atelier en Quantité Maîtrisée',
      body: 'Chaque panneau amazigh tissé main est produit en petite série et jamais reproduit en masse.',
    },
    process: {
      eyebrow: 'COMMANDER',
      title: 'Le Processus de Commande',
      steps: [
        { num: '01', title: 'DÉCOUVREZ VOTRE VESTE', desc: 'Explorez le portant interactif et les détails textiles.' },
        { num: '02', title: 'CHOISISSEZ VOTRE TAILLE', desc: 'Sélectionnez votre coupe avec notre guide des tailles.' },
        { num: '03', title: 'COMMANDEZ VIA WHATSAPP', desc: 'Ouvrez un message pré-rempli directement avec notre atelier.' },
        { num: '04', title: 'CONFIRMEZ LA COMMANDE', desc: 'Notre équipe valide la disponibilité et la livraison.' },
        { num: '05', title: 'RECEVEZ VOTRE COLIS', desc: 'Livraison express internationale suivie dans sa housse en coton.' },
      ],
    },
    product: {
      selectSize: 'Choisir la Taille',
      sizeGuide: 'Guide des Tailles',
      quantity: 'Quantité',
      orderWhatsapp: 'COMMANDER VIA WHATSAPP',
      sizeRequired: 'Veuillez sélectionner une taille avant de commander.',
      fabricCraft: 'Tissu & Savoir-Faire',
      shipping: 'Livraison & Entretien',
      backToCollection: 'Retour au Showroom',
    },
  },
  ar: {
    nav: {
      collections: 'المجموعات',
      shop: 'المتجر',
      heritage: 'تراثنا',
      craftsmanship: 'الحرفية',
      contact: 'تواصل معنا',
      admin: 'إدارة الأتيليه',
      whatsapp: 'واتساب',
    },
    hero: {
      eyebrow: 'دار إيزوران · مراكش',
      headline: 'ارتدِ تراثك.',
      subtitle: 'حرفية مغربية. هوية معاصرة.',
      description:
        'اكتشف تعبيراً جديداً عن الحرفية المغربية من خلال سترات حصرية مستوحاة من التراث الأمازيغي.',
      exploreCta: 'استكشف المجموعة',
      storyCta: 'قصتنا',
    },
    rail: {
      eyebrow: 'صالة العرض التفاعلية',
      title: 'معرض السترات المعلّقة',
      subtitle:
        'تنقل عبر القضيب المعدني لاستكشاف كل تصميم. اضغط على أي سترة لفتح العرض التفاعلي.',
      hint: 'مرر المؤشر للتقريب · اسحب للاستعراض · اضغط للتفاصيل',
      viewDetails: 'عرض التفاصيل',
    },
    collection: {
      eyebrow: 'المجموعة',
      title: 'ستة تصاميم أصلية',
      all: 'جميع القطع',
    },
    heritage: {
      eyebrow: 'تراثنا',
      title: 'نُسج في الأطلس الكبير. صُمم للعالم.',
      body1:
        'إيزوران — وتعني "الجذور" بالأمازيغية — تجمع بين قرون من الرمزية النسيجية الأمازيغية والأزياء المعاصرة.',
      body2:
        'نجمع بين قماش الجوت الطبيعي الخام والأشرطة الهندسية المنسوجة يدوياً في مراكش.',
    },
    details: {
      eyebrow: 'التفاصيل',
      title: 'الخامات وجودة التنفيذ',
    },
    worn: {
      eyebrow: 'بأسلوب مختلف',
      title: 'العمارة المغربية المعاصرة',
    },
    limited: {
      eyebrow: 'إصدار محدود',
      title: 'إصدارات صغيرة من الأتيليه',
      body: 'تُصنع كل قطعة نسيج أمازيغي يدوياً بكميات محدودة دون إنتاج تجاري ضخم.',
    },
    process: {
      eyebrow: 'كيفية الطلب',
      title: 'خطوات اقتناء قطعتك',
      steps: [
        { num: '01', title: 'اكتشف سترتك', desc: 'استعرض المعرض التفاعلي وتفاصيل النسيج.' },
        { num: '02', title: 'اختر مقاسك', desc: 'حدد المقاس المناسب عبر دليل المقاسات.' },
        { num: '03', title: 'اطلب عبر واتساب', desc: 'أرسل رسالة جاهزة مباشرة إلى أتيليه مراكش.' },
        { num: '04', title: 'أكّد طلبك', desc: 'يؤكد فريقنا التوفر وتفاصيل الشحن.' },
        { num: '05', title: 'استلم طردك', desc: 'شحن دولي سريع مع تتبع في تغليف فاخر.' },
      ],
    },
    product: {
      selectSize: 'اختر المقاس',
      sizeGuide: 'دليل المقاسات',
      quantity: 'الكمية',
      orderWhatsapp: 'اطلب عبر واتساب',
      sizeRequired: 'يرجى اختيار المقاس قبل الطلب.',
      fabricCraft: 'النسيج والحرفية',
      shipping: 'الشحن والعناية',
      backToCollection: 'العودة إلى صالة العرض',
    },
  },
};
