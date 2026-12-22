import { IZURAN_CONFIG, JacketProduct, JacketSize } from '@/data/jackets';
import { Locale } from '@/context/LocaleContext';
import { formatPrice } from '@/lib/utils';

export function sanitizePhone(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function buildGeneralWhatsAppUrl(locale: Locale = 'en'): string {
  const phone = sanitizePhone(IZURAN_CONFIG.whatsappNumber);
  const messages: Record<Locale, string> = {
    en: `Hello ${IZURAN_CONFIG.brandName} Atelier, I would like to inquire about your Moroccan Amazigh jacket collection.`,
    fr: `Bonjour l'atelier ${IZURAN_CONFIG.brandName}, je souhaite obtenir des renseignements sur votre collection de vestes amazighes marocaines.`,
    ar: `السلام عليكم أتيليه ${IZURAN_CONFIG.brandName}، أود الاستفسار عن مجموعة السترات المغربية الأمازيغية.`,
  };
  return `https://wa.me/${phone}?text=${encodeURIComponent(messages[locale])}`;
}

export function buildJacketOrderWhatsAppUrl(
  jacket: JacketProduct,
  size: JacketSize,
  quantity: number = 1,
  pageUrl?: string,
  locale: Locale = 'en'
): string {
  const phone = sanitizePhone(IZURAN_CONFIG.whatsappNumber);
  const unitPrice = formatPrice(jacket.price, IZURAN_CONFIG.currency);
  const totalPrice = formatPrice(jacket.price * quantity, IZURAN_CONFIG.currency);

  const templates: Record<Locale, string[]> = {
    en: [
      `Hello ${IZURAN_CONFIG.brandName} Atelier,`,
      '',
      `I would like to order:`,
      `• Jacket: ${jacket.name} (No. ${jacket.code})`,
      `• Size: ${size}`,
      `• Quantity: ${quantity}`,
      `• Price: ${unitPrice}${quantity > 1 ? ` (Total: ${totalPrice})` : ''}`,
      ...(pageUrl ? [`• Reference: ${pageUrl}`] : []),
      '',
      `Please confirm availability and delivery details.`,
    ],
    fr: [
      `Bonjour l'atelier ${IZURAN_CONFIG.brandName},`,
      '',
      `Je souhaite commander :`,
      `• Veste : ${jacket.name} (N° ${jacket.code})`,
      `• Taille : ${size}`,
      `• Quantité : ${quantity}`,
      `• Prix : ${unitPrice}${quantity > 1 ? ` (Total : ${totalPrice})` : ''}`,
      ...(pageUrl ? [`• Référence : ${pageUrl}`] : []),
      '',
      `Merci de confirmer la disponibilité et les modalités de livraison.`,
    ],
    ar: [
      `السلام عليكم أتيليه ${IZURAN_CONFIG.brandName}،`,
      '',
      `أرغب في طلب القطعة التالية:`,
      `• السترة: ${jacket.name} (رقم ${jacket.code})`,
      `• المقاس: ${size}`,
      `• الكمية: ${quantity}`,
      `• السعر: ${unitPrice}${quantity > 1 ? ` (المجموع: ${totalPrice})` : ''}`,
      ...(pageUrl ? [`• رابط القطعة: ${pageUrl}`] : []),
      '',
      `يرجى تأكيد التوفر وتفاصيل الشحن.`,
    ],
  };

  return `https://wa.me/${phone}?text=${encodeURIComponent(templates[locale].join('\n'))}`;
}
