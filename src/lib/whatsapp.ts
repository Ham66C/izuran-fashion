import { IZURAN_CONFIG, JacketProduct, JacketSize } from '@/data/jackets';
import { formatPrice } from '@/lib/utils';

export function sanitizePhone(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function buildGeneralWhatsAppUrl(customMessage?: string): string {
  const phone = sanitizePhone(IZURAN_CONFIG.whatsappNumber);
  const text =
    customMessage ??
    `Hello ${IZURAN_CONFIG.brandName} Atelier, I would like to inquire about your Moroccan Amazigh jacket collection.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function buildJacketOrderWhatsAppUrl(
  jacket: JacketProduct,
  size: JacketSize,
  pageUrl?: string
): string {
  const phone = sanitizePhone(IZURAN_CONFIG.whatsappNumber);
  const priceText = formatPrice(jacket.price, IZURAN_CONFIG.currency);

  const lines = [
    `Hello ${IZURAN_CONFIG.brandName} Atelier,`,
    '',
    `I would like to order:`,
    `• Jacket: ${jacket.name} (No. ${jacket.code})`,
    `• Size: ${size}`,
    `• Price: ${priceText}`,
    ...(pageUrl ? [`• Link: ${pageUrl}`] : []),
    '',
    `Please confirm availability and delivery details.`,
  ];

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
