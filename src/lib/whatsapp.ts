import { BrandSettings, JacketSize, Product } from '@/types/brand';
import { formatPrice } from '@/lib/utils';

export interface WhatsAppOrderPayload {
  product: Product;
  size: JacketSize;
  quantity: number;
  productUrl: string;
  settings: BrandSettings;
}

export function sanitizePhoneNumber(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function buildOrderMessage(payload: WhatsAppOrderPayload): string {
  const { product, size, quantity, productUrl, settings } = payload;
  const total = formatPrice(product.price * quantity, settings.currency);
  const unit = formatPrice(product.price, settings.currency);

  return [
    `Hello ${settings.brandName} Atelier,`,
    '',
    `I would like to place an order inquiry:`,
    `• Piece: ${product.modelCode} — ${product.name}`,
    `• Size: ${size}`,
    `• Quantity: ${quantity}`,
    `• Price: ${unit} (Total: ${total})`,
    `• Reference: ${productUrl}`,
    '',
    `Please confirm availability and next steps for delivery.`,
  ].join('\n');
}

export function buildGeneralInquiryUrl(settings: BrandSettings, customText?: string): string | null {
  const cleanNumber = sanitizePhoneNumber(settings.whatsappNumber);
  if (!cleanNumber) return null;
  const text =
    customText ??
    `Hello ${settings.brandName} Atelier, I would like to inquire about your Moroccan Amazigh jacket collection.`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export function buildOrderWhatsAppUrl(payload: WhatsAppOrderPayload): {
  url: string | null;
  message: string;
  hasConfiguredNumber: boolean;
} {
  const message = buildOrderMessage(payload);
  const cleanNumber = sanitizePhoneNumber(payload.settings.whatsappNumber);
  if (!cleanNumber) {
    return { url: null, message, hasConfiguredNumber: false };
  }
  return {
    url: `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`,
    message,
    hasConfiguredNumber: true,
  };
}
