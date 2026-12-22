import React, { createContext, useContext, useEffect, useState } from 'react';

export type Locale = 'en' | 'fr' | 'ar';

interface CopyDictionary {
  nav: {
    collections: string;
    jackets: string;
    story: string;
    contact: string;
    whatsapp: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    statement: string;
    exploreCta: string;
    whatsappCta: string;
  };
  rail: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hint: string;
    inspect: string;
  };
  story: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
  };
  detail: {
    selectSize: string;
    sizeGuide: string;
    sizeRequired: string;
    orderWhatsapp: string;
    backToRail: string;
    fabric: string;
    craftsmanship: string;
  };
}

const COPY: Record<Locale, CopyDictionary> = {
  en: {
    nav: {
      collections: 'Collections',
      jackets: 'Jackets',
      story: 'Our Story',
      contact: 'Contact',
      whatsapp: 'Order on WhatsApp',
    },
    hero: {
      eyebrow: 'MOROCCAN AMAZIGH OUTERWEAR · MARRAKECH',
      headline: 'Woven Heritage. Tailored Today.',
      statement:
        'Contemporary Moroccan jackets crafted from natural woven jute and authentic Amazigh textiles.',
      exploreCta: 'Explore the Collection',
      whatsappCta: 'Order on WhatsApp',
    },
    rail: {
      eyebrow: 'THE HANGING RAIL',
      title: 'Atelier Exhibition',
      subtitle:
        'Six original IZURAN silhouettes suspended in natural light. Hover to swing a piece, or click to lift it off the rail for close inspection.',
      hint: 'Hover to swing · Drag or swipe rail · Click to lift & inspect',
      inspect: 'Inspect Piece',
    },
    story: {
      eyebrow: 'OUR STORY',
      title: 'Rooted in the High Atlas. Cut for Modern Dress.',
      p1: 'IZURAN — meaning “Roots” in Tamazight — pairs raw natural burlap-inspired jute with authentic geometric bands woven by Moroccan master artisans.',
      p2: 'Every silhouette is produced in small batches in Marrakech, preserving traditional Amazigh motifs inside clean, architectural outerwear built to last.',
    },
    detail: {
      selectSize: 'Select Size',
      sizeGuide: 'Size Guide',
      sizeRequired: 'Please select a size before ordering.',
      orderWhatsapp: 'Order on WhatsApp',
      backToRail: 'Return to Rail',
      fabric: 'Material & Lining',
      craftsmanship: 'Atelier Craftsmanship',
    },
  },
  fr: {
    nav: {
      collections: 'Collections',
      jackets: 'Vestes',
      story: 'Notre Histoire',
      contact: 'Contact',
      whatsapp: 'Commander sur WhatsApp',
    },
    hero: {
      eyebrow: 'VESTES AMAZIGHES MAROCAINES · MARRAKECH',
      headline: 'Héritage Tissé. Coupe Contemporaine.',
      statement:
        'Des vestes marocaines contemporaines confectionnées en toile de jute naturelle et textiles amazighs authentiques.',
      exploreCta: 'Explorer la Collection',
      whatsappCta: 'Commander sur WhatsApp',
    },
    rail: {
      eyebrow: 'LE PORTANT D’ATELIER',
      title: 'Exposition Suspendue',
      subtitle:
        'Six silhouettes IZURAN originales suspendues à la lumière naturelle. Survolez pour faire osciller une veste, ou cliquez pour la décrocher et l’inspecter.',
      hint: 'Survolez · Faites glisser · Cliquez pour inspecter',
      inspect: 'Inspecter',
    },
    story: {
      eyebrow: 'NOTRE HISTOIRE',
      title: 'Ancré dans le Haut Atlas. Coupé pour Aujourd’hui.',
      p1: 'IZURAN — « Racines » en tamazight — unit la toile de jute naturelle brute à d’authentiques bandes géométriques tissées par des artisans marocains.',
      p2: 'Chaque silhouette est confectionnée en petite série à Marrakech, préservant les motifs amazighs dans une coupe architecturale contemporaine.',
    },
    detail: {
      selectSize: 'Choisir la Taille',
      sizeGuide: 'Guide des Tailles',
      sizeRequired: 'Veuillez sélectionner une taille avant de commander.',
      orderWhatsapp: 'Commander sur WhatsApp',
      backToRail: 'Retour au Portant',
      fabric: 'Matière & Doublure',
      craftsmanship: 'Savoir-Faire d’Atelier',
    },
  },
  ar: {
    nav: {
      collections: 'المجموعات',
      jackets: 'السترات',
      story: 'قصتنا',
      contact: 'تواصل معنا',
      whatsapp: 'اطلب عبر واتساب',
    },
    hero: {
      eyebrow: 'سترات مغربية أمازيغية · مراكش',
      headline: 'تراث منسوج. تصميم معاصر.',
      statement:
        'سترات مغربية معاصرة مصنوعة من قماش الجوت الطبيعي والمنسوجات الأمازيغية الأصيلة.',
      exploreCta: 'استكشف المجموعة',
      whatsappCta: 'اطلب عبر واتساب',
    },
    rail: {
      eyebrow: 'حامل العرض',
      title: 'معرض الأتيليه',
      subtitle:
        'ست سترات أصلية معلّقة في ضوء طبيعي. مرّر المؤشر لتحريك السترة، أو اضغط لرفعها وفحص تفاصيلها.',
      hint: 'مرّر المؤشر · اسحب الحامل · اضغط للفحص',
      inspect: 'فحص القطعة',
    },
    story: {
      eyebrow: 'قصتنا',
      title: 'جذور من الأطلس الكبير. قصّات عصرية.',
      p1: 'إيزوران — وتعني "الجذور" بالأمازيغية — تجمع بين قماش الجوت الطبيعي الخام والزخارف الهندسية المنسوجة يدوياً على يد حرفيين مغاربة.',
      p2: 'تُنتج كل قطعة بكميات محدودة في أتيليه مراكش، لتحفظ الهوية الأمازيغية في سترات عصرية راقية.',
    },
    detail: {
      selectSize: 'اختر المقاس',
      sizeGuide: 'دليل المقاسات',
      sizeRequired: 'يرجى اختيار المقاس قبل الطلب.',
      orderWhatsapp: 'اطلب عبر واتساب',
      backToRail: 'العودة إلى الحامل',
      fabric: 'الخامة والبطانة',
      craftsmanship: 'حرفية الأتيليه',
    },
  },
};

interface LocaleContextValue {
  locale: Locale;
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
    <LocaleContext.Provider value={{ locale, setLocale, t: COPY[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
};

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}
