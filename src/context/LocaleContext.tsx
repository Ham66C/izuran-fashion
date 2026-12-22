import React, { createContext, useContext, useEffect, useState } from 'react';

export type Locale = 'en' | 'fr' | 'ar';

export interface CopyDictionary {
  nav: {
    collections: string;
    jackets: string;
    story: string;
    contact: string;
    whatsapp: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    statement: string;
    exploreCta: string;
    whatsappCta: string;
    atelierTag: string;
  };
  rail: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hint: string;
    allCollections: string;
    viewPiece: string;
  };
  story: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    cta: string;
  };
  detail: {
    selectSize: string;
    sizeGuide: string;
    quantity: string;
    sizeRequired: string;
    orderWhatsapp: string;
    backToRail: string;
    openFullPage: string;
    fabric: string;
    craftsmanship: string;
    delivery: string;
    colorway: string;
    referenceBadge: string;
    conceptBadge: string;
    dragToInspect: string;
    swipeHint: string;
  };
  sizeGuide: {
    eyebrow: string;
    title: string;
    note: string;
    size: string;
    chest: string;
    shoulder: string;
    length: string;
    sleeve: string;
  };
  footer: {
    tagline: string;
    navigation: string;
    concierge: string;
    railLink: string;
    storyLink: string;
    shipping: string;
    rights: string;
    location: string;
  };
}

const COPY: Record<Locale, CopyDictionary> = {
  en: {
    nav: {
      collections: 'Collections',
      jackets: 'Jackets',
      story: 'Our Story',
      contact: 'Contact',
      whatsapp: 'WhatsApp',
      language: 'Language',
    },
    hero: {
      eyebrow: 'MOROCCAN AMAZIGH OUTERWEAR · MARRAKECH',
      headline: 'Woven Heritage. Tailored Today.',
      statement:
        'Contemporary Moroccan jackets crafted from natural woven jute and authentic Amazigh textiles.',
      exploreCta: 'Explore Collection',
      whatsappCta: 'Order on WhatsApp',
      atelierTag: 'Marrakech Atelier',
    },
    rail: {
      eyebrow: 'THE HANGING RAIL',
      title: 'Atelier Exhibition',
      subtitle:
        'Original IZURAN silhouettes suspended in natural light. Hover to swing a jacket, or select any piece to lift it from the rail and inspect every detail.',
      hint: 'Hover to swing · Swipe rail · Click to inspect',
      allCollections: 'All Editions',
      viewPiece: 'View Jacket',
    },
    story: {
      eyebrow: 'OUR STORY',
      title: 'Rooted in the High Atlas. Cut for Modern Dress.',
      p1: 'IZURAN — meaning “Roots” in Tamazight — pairs raw natural burlap-inspired jute with authentic geometric bands woven by Moroccan master artisans.',
      p2: 'Every silhouette is produced in small batches in Marrakech, preserving traditional Amazigh motifs inside clean, architectural outerwear built to endure.',
      cta: 'Speak with our Marrakech Atelier',
    },
    detail: {
      selectSize: 'Select Size',
      sizeGuide: 'Size Guide',
      quantity: 'Quantity',
      sizeRequired: 'Please select a size before ordering.',
      orderWhatsapp: 'Order on WhatsApp',
      backToRail: 'Return to Rail',
      openFullPage: 'Open Full Product Page',
      fabric: 'Material & Lining',
      craftsmanship: 'Atelier Craftsmanship',
      delivery: 'International Delivery',
      colorway: 'Colorway',
      referenceBadge: 'Signature Reference Piece',
      conceptBadge: 'Atelier Design Concept',
      dragToInspect: 'Drag to inspect weave',
      swipeHint: 'Swipe or tap thumbnails to explore',
    },
    sizeGuide: {
      eyebrow: 'Atelier Measurements',
      title: 'Size & Fit Guide',
      note: 'Garment measurements are taken flat across the outer natural jute shell. Select your regular size for a structured tailored drape, or share your height on WhatsApp for personal advice.',
      size: 'Size',
      chest: 'Chest',
      shoulder: 'Shoulder',
      length: 'Back Length',
      sleeve: 'Sleeve',
    },
    footer: {
      tagline:
        'Contemporary Moroccan Amazigh outerwear, crafted from natural woven jute and authentic hand-loomed textiles.',
      navigation: 'Navigation',
      concierge: 'Atelier Concierge',
      railLink: 'The Jacket Rail',
      storyLink: 'Our Story',
      shipping: 'Worldwide tracked express courier from Marrakech (4–7 business days).',
      rights: 'All rights reserved.',
      location: 'Marrakech & High Atlas, Morocco',
    },
  },
  fr: {
    nav: {
      collections: 'Collections',
      jackets: 'Vestes',
      story: 'Notre Histoire',
      contact: 'Contact',
      whatsapp: 'WhatsApp',
      language: 'Langue',
    },
    hero: {
      eyebrow: 'VESTES AMAZIGHES MAROCAINES · MARRAKECH',
      headline: 'Héritage Tissé. Coupe Contemporaine.',
      statement:
        'Des vestes marocaines contemporaines confectionnées en toile de jute naturelle et textiles amazighs authentiques.',
      exploreCta: 'Explorer la Collection',
      whatsappCta: 'Commander sur WhatsApp',
      atelierTag: 'Atelier Marrakech',
    },
    rail: {
      eyebrow: 'LE PORTANT D’ATELIER',
      title: 'Exposition Suspendue',
      subtitle:
        'Silhouettes IZURAN originales suspendues à la lumière naturelle. Survolez pour faire osciller une pièce, ou cliquez pour l’inspecter en détail.',
      hint: 'Survolez · Faites glisser · Cliquez pour inspecter',
      allCollections: 'Toutes les Éditions',
      viewPiece: 'Voir la Veste',
    },
    story: {
      eyebrow: 'NOTRE HISTOIRE',
      title: 'Ancré dans le Haut Atlas. Coupé pour Aujourd’hui.',
      p1: 'IZURAN — « Racines » en tamazight — unit la toile de jute naturelle brute à d’authentiques bandes géométriques tissées par des artisans marocains.',
      p2: 'Chaque silhouette est confectionnée en petite série à Marrakech, préservant les motifs amazighs dans une coupe architecturale contemporaine.',
      cta: 'Contacter notre Atelier à Marrakech',
    },
    detail: {
      selectSize: 'Choisir la Taille',
      sizeGuide: 'Guide des Tailles',
      quantity: 'Quantité',
      sizeRequired: 'Veuillez sélectionner une taille avant de commander.',
      orderWhatsapp: 'Commander sur WhatsApp',
      backToRail: 'Retour au Portant',
      openFullPage: 'Ouvrir la Fiche Produit',
      fabric: 'Matière & Doublure',
      craftsmanship: 'Savoir-Faire d’Atelier',
      delivery: 'Livraison Internationale',
      colorway: 'Teinte',
      referenceBadge: 'Pièce de Référence Signature',
      conceptBadge: 'Concept d’Atelier',
      dragToInspect: 'Glissez pour inspecter la trame',
      swipeHint: 'Faites glisser ou sélectionnez une vue',
    },
    sizeGuide: {
      eyebrow: 'Mesures d’Atelier',
      title: 'Guide des Tailles',
      note: 'Les mesures sont prises à plat sur la toile extérieure en jute. Choisissez votre taille habituelle ou partagez vos mensurations sur WhatsApp pour un conseil personnalisé.',
      size: 'Taille',
      chest: 'Poitrine',
      shoulder: 'Épaules',
      length: 'Longueur Dos',
      sleeve: 'Manche',
    },
    footer: {
      tagline:
        'Vestes marocaines amazighes contemporaines, confectionnées en toile de jute naturelle et textiles tissés à la main.',
      navigation: 'Navigation',
      concierge: 'Conciergerie Atelier',
      railLink: 'Le Portant',
      storyLink: 'Notre Histoire',
      shipping: 'Livraison express internationale suivie depuis Marrakech (4 à 7 jours ouvrés).',
      rights: 'Tous droits réservés.',
      location: 'Marrakech & Haut Atlas, Maroc',
    },
  },
  ar: {
    nav: {
      collections: 'المجموعات',
      jackets: 'السترات',
      story: 'حكايتنا',
      contact: 'تواصل معنا',
      whatsapp: 'واتساب',
      language: 'اللغة',
    },
    hero: {
      eyebrow: 'أزياء مغربية أمازيغية معاصرة · مراكش',
      headline: 'تراثٌ منسوج. أناقةٌ معاصرة.',
      statement:
        'سترات مغربية حصرية تُحاك من قماش الجوت الطبيعي وتُزيَّن بمنسوجات أمازيغية أصيلة بروح تصميمية حديثة.',
      exploreCta: 'استكشف المجموعة',
      whatsappCta: 'اطلب عبر واتساب',
      atelierTag: 'أتيليه مراكش',
    },
    rail: {
      eyebrow: 'معرض السترات المعلّقة',
      title: 'تشكيلة الأتيليه',
      subtitle:
        'تصاميم IZURAN الأصلية معلّقة في ضوءٍ طبيعي هادئ. مرّر المؤشر لتحريك القطعة، أو اضغط على أي سترة لرفعها واستكشاف تفاصيل نسيجها.',
      hint: 'مرّر المؤشر للتحريك · اسحب للاستعراض · اضغط للفحص',
      allCollections: 'جميع الإصدارات',
      viewPiece: 'استعراض السترة',
    },
    story: {
      eyebrow: 'حكاية الدار',
      title: 'جذورٌ من الأطلس الكبير. قصّاتٌ لعالم اليوم.',
      p1: 'تستلهم دار IZURAN — التي تعني «الجذور» بالأمازيغية — هويتها من النسيج المغربي العريق، فتجمع بين قماش الجوت الطبيعي الخام والأشرطة الهندسية المنسوجة يدوياً في جبال الأطلس.',
      p2: 'تُنفّذ كل سترة بكميات محدودة داخل أتيليه مراكش، لتقدّم قطعاً معمارية راقية تحفظ أصالة الرموز الأمازيغية وتلائم الذوق العالمي المعاصر.',
      cta: 'تواصل مع أتيليه مراكش',
    },
    detail: {
      selectSize: 'اختر المقاس',
      sizeGuide: 'دليل المقاسات',
      quantity: 'الكمية',
      sizeRequired: 'يرجى اختيار المقاس المناسب قبل إتمام الطلب.',
      orderWhatsapp: 'اطلب عبر واتساب',
      backToRail: 'العودة إلى المعرض',
      openFullPage: 'فتح صفحة القطعة الكاملة',
      fabric: 'الخامات والبطانة',
      craftsmanship: 'الحرفية والتفاصيل',
      delivery: 'الشحن الدولي',
      colorway: 'الألوان',
      referenceBadge: 'القطعة المرجعية الأساسية',
      conceptBadge: 'تصور تصميمي من الأتيليه',
      dragToInspect: 'اسحب لاستكشاف نسيج القماش',
      swipeHint: 'اسحب أو اختر الصور المصغّرة للاستعراض',
    },
    sizeGuide: {
      eyebrow: 'قياسات الأتيليه',
      title: 'دليل المقاسات والملاءمة',
      note: 'تُؤخذ القياسات التالية بشكل مسطّح على النسيج الخارجي للسترة. اختر مقاسك المعتاد لإطلالة متوازنة، أو شاركنا طولك عبر واتساب لمساعدتك في الاختيار.',
      size: 'المقاس',
      chest: 'محيط الصدر',
      shoulder: 'عرض الكتفين',
      length: 'طول الظهر',
      sleeve: 'طول الكم',
    },
    footer: {
      tagline:
        'دار أزياء مغربية مستقلة تجمع بين نسيج الجوت الطبيعي والحرفية الأمازيغية الأصيلة في سترات معاصرة.',
      navigation: 'التصفح',
      concierge: 'خدمة عملاء الأتيليه',
      railLink: 'معرض السترات',
      storyLink: 'حكاية الدار',
      shipping: 'شحن دولي سريع مع رقم تتبع من مراكش إلى مختلف دول العالم (4 إلى 7 أيام عمل).',
      rights: 'جميع الحقوق محفوظة.',
      location: 'مراكش والأطلس الكبير، المغرب',
    },
  },
};

interface LocaleContextValue {
  locale: Locale;
  isRtl: boolean;
  setLocale: (locale: Locale) => void;
  t: CopyDictionary;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>(() => {
    const saved = localStorage.getItem('izuran_locale') as Locale | null;
    return saved && ['en', 'fr', 'ar'].includes(saved) ? saved : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('izuran_locale', locale);
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, isRtl: locale === 'ar', setLocale, t: COPY[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
};

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}
