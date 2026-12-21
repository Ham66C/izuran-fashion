import { BrandSettings, Collection, OrderRecord, Product } from '@/types/brand';
import { SEED_COLLECTIONS, SEED_PRODUCTS, SEED_SETTINGS } from '@/data/seedData';

const DB_NAME = 'izuran_atelier_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv_store';

export interface PersistedState {
  products: Product[];
  collections: Collection[];
  orders: OrderRecord[];
  settings: BrandSettings;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbGet<T>(key: string): Promise<T | undefined> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(value, key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

export async function loadPersistedState(): Promise<PersistedState> {
  try {
    const [products, collections, orders, settings] = await Promise.all([
      idbGet<Product[]>('products'),
      idbGet<Collection[]>('collections'),
      idbGet<OrderRecord[]>('orders'),
      idbGet<BrandSettings>('settings'),
    ]);

    const finalState: PersistedState = {
      products: products && products.length > 0 ? products : SEED_PRODUCTS,
      collections: collections && collections.length > 0 ? collections : SEED_COLLECTIONS,
      orders: orders ?? [],
      settings: settings ? { ...SEED_SETTINGS, ...settings } : SEED_SETTINGS,
    };

    if (!products) await idbSet('products', finalState.products);
    if (!collections) await idbSet('collections', finalState.collections);
    if (!orders) await idbSet('orders', finalState.orders);
    if (!settings) await idbSet('settings', finalState.settings);

    return finalState;
  } catch {
    return {
      products: SEED_PRODUCTS,
      collections: SEED_COLLECTIONS,
      orders: [],
      settings: SEED_SETTINGS,
    };
  }
}

export async function saveProducts(products: Product[]): Promise<void> {
  await idbSet('products', products);
}

export async function saveCollections(collections: Collection[]): Promise<void> {
  await idbSet('collections', collections);
}

export async function saveOrders(orders: OrderRecord[]): Promise<void> {
  await idbSet('orders', orders);
}

export async function saveSettings(settings: BrandSettings): Promise<void> {
  await idbSet('settings', settings);
}

export async function resetAllData(): Promise<PersistedState> {
  const fresh: PersistedState = {
    products: SEED_PRODUCTS,
    collections: SEED_COLLECTIONS,
    orders: [],
    settings: SEED_SETTINGS,
  };
  await Promise.all([
    idbSet('products', fresh.products),
    idbSet('collections', fresh.collections),
    idbSet('orders', fresh.orders),
    idbSet('settings', fresh.settings),
  ]);
  return fresh;
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
