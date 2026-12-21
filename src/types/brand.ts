export type Locale = 'en' | 'fr' | 'ar';

export type JacketSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export const ALL_SIZES: JacketSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export type GallerySlotKey =
  | 'front'
  | 'back'
  | 'leftSide'
  | 'rightSide'
  | 'collar'
  | 'pockets'
  | 'embroidery'
  | 'fabricTexture'
  | 'modelWorn';

export interface GalleryPhoto {
  slot: GallerySlotKey;
  label: string;
  url: string;
  isPrototype?: boolean;
}

export type AvailabilityStatus = 'in_stock' | 'made_to_order' | 'limited' | 'sold_out';

export interface Product {
  id: string;
  slug: string;
  modelCode: string; // e.g., "MODEL 01"
  name: string;
  subtitle: string;
  collectionId: string;
  price: number;
  description: string;
  colorway: string;
  fabricComposition: string;
  craftsmanshipNotes: string;
  shippingNotes: string;
  availableSizes: JacketSize[];
  stockBySize: Partial<Record<JacketSize, number>>;
  availabilityStatus: AvailabilityStatus;
  featured: boolean;
  isLimitedEdition: boolean;
  /** Only displayed when explicitly configured (> 0) by administrator */
  limitedQuantity?: number | null;
  /** Distinguishes studio reference, concept prototype, and final production photography */
  mediaStatus: 'reference' | 'prototype' | 'photographed';
  mainImage: string;
  gallery: Partial<Record<GallerySlotKey, string>>;
  /** Multi-angle 360 photographic sequence (ordered URLs/DataURLs) */
  sequence360: string[];
  /** Optional GLB/GLTF 3D model URL or DataURL */
  model3dUrl?: string;
  /** Visual accent color for subtle UI highlights */
  accentHex: string;
  createdAt: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  season: string;
  description: string;
  coverImage: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'in_production' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderRecord {
  id: string;
  productId: string;
  productName: string;
  modelCode: string;
  size: JacketSize;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  currency: string;
  customerNote?: string;
  status: OrderStatus;
  createdAt: string;
}

export interface SocialPost {
  id: string;
  imageUrl: string;
  caption: string;
  linkUrl: string;
  tag: string;
}

export interface BrandSettings {
  brandName: string;
  tagline: string;
  atelierLocation: string;
  /** Configurable in Admin Settings — intentionally empty by default until set by brand owner */
  whatsappNumber: string;
  contactEmail: string;
  instagramUrl: string;
  instagramHandle: string;
  currency: string;
  shippingSummary: string;
  returnsPolicy: string;
  socialGallery: SocialPost[];
}
