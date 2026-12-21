import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  BrandSettings,
  Collection,
  JacketSize,
  Locale,
  OrderRecord,
  OrderStatus,
  Product,
} from '@/types/brand';
import {
  loadPersistedState,
  resetAllData,
  saveCollections,
  saveOrders,
  saveProducts,
  saveSettings,
} from '@/lib/storage';
import { SEED_COLLECTIONS, SEED_PRODUCTS, SEED_SETTINGS } from '@/data/seedData';
import { TRANSLATIONS, TranslationDictionary } from '@/i18n/translations';

export interface BagItem {
  id: string;
  productId: string;
  size: JacketSize;
  quantity: number;
}

interface StoreContextValue {
  isLoading: boolean;
  products: Product[];
  collections: Collection[];
  orders: OrderRecord[];
  settings: BrandSettings;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationDictionary;
  bag: BagItem[];
  isBagOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  addToBag: (productId: string, size: JacketSize, quantity?: number) => void;
  removeFromBag: (bagItemId: string) => void;
  clearBag: () => void;
  // Admin CRUD
  addProduct: (product: Product) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addCollection: (collection: Collection) => Promise<void>;
  updateCollection: (collection: Collection) => Promise<void>;
  deleteCollection: (id: string) => Promise<void>;
  registerOrder: (order: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>) => Promise<OrderRecord>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  updateSettings: (settings: BrandSettings) => Promise<void>;
  resetStore: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [collections, setCollections] = useState<Collection[]>(SEED_COLLECTIONS);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [settings, setSettings] = useState<BrandSettings>(SEED_SETTINGS);
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = localStorage.getItem('izuran_locale') as Locale | null;
    return saved && ['en', 'fr', 'ar'].includes(saved) ? saved : 'en';
  });
  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const raw = localStorage.getItem('izuran_bag');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [isBagOpen, setIsBagOpen] = useState(false);

  useEffect(() => {
    let active = true;
    loadPersistedState().then((state) => {
      if (!active) return;
      setProducts(state.products);
      setCollections(state.collections);
      setOrders(state.orders);
      setSettings(state.settings);
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('izuran_locale', locale);
  }, [locale]);

  useEffect(() => {
    localStorage.setItem('izuran_bag', JSON.stringify(bag));
  }, [bag]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);

  const addToBag = useCallback((productId: string, size: JacketSize, quantity = 1) => {
    setBag((prev) => {
      const existing = prev.find((item) => item.productId === productId && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { id: `${productId}-${size}-${Date.now()}`, productId, size, quantity }];
    });
    setIsBagOpen(true);
  }, []);

  const removeFromBag = useCallback((bagItemId: string) => {
    setBag((prev) => prev.filter((item) => item.id !== bagItemId));
  }, []);

  const clearBag = useCallback(() => setBag([]), []);

  const addProduct = useCallback(async (product: Product) => {
    setProducts((prev) => {
      const next = [product, ...prev];
      saveProducts(next);
      return next;
    });
  }, []);

  const updateProduct = useCallback(async (product: Product) => {
    setProducts((prev) => {
      const next = prev.map((p) => (p.id === product.id ? product : p));
      saveProducts(next);
      return next;
    });
  }, []);

  const deleteProduct = useCallback(async (id: string) => {
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      saveProducts(next);
      return next;
    });
  }, []);

  const addCollection = useCallback(async (collection: Collection) => {
    setCollections((prev) => {
      const next = [...prev, collection];
      saveCollections(next);
      return next;
    });
  }, []);

  const updateCollection = useCallback(async (collection: Collection) => {
    setCollections((prev) => {
      const next = prev.map((c) => (c.id === collection.id ? collection : c));
      saveCollections(next);
      return next;
    });
  }, []);

  const deleteCollection = useCallback(async (id: string) => {
    setCollections((prev) => {
      const next = prev.filter((c) => c.id !== id);
      saveCollections(next);
      return next;
    });
  }, []);

  const registerOrder = useCallback(
    async (payload: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>): Promise<OrderRecord> => {
      const record: OrderRecord = {
        ...payload,
        id: `IZR-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => {
        const next = [record, ...prev];
        saveOrders(next);
        return next;
      });
      return record;
    },
    []
  );

  const updateOrderStatus = useCallback(async (orderId: string, status: OrderStatus) => {
    setOrders((prev) => {
      const next = prev.map((o) => (o.id === orderId ? { ...o, status } : o));
      saveOrders(next);
      return next;
    });
  }, []);

  const updateSettings = useCallback(async (nextSettings: BrandSettings) => {
    setSettings(nextSettings);
    await saveSettings(nextSettings);
  }, []);

  const resetStore = useCallback(async () => {
    const fresh = await resetAllData();
    setProducts(fresh.products);
    setCollections(fresh.collections);
    setOrders(fresh.orders);
    setSettings(fresh.settings);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        isLoading,
        products,
        collections,
        orders,
        settings,
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
        bag,
        isBagOpen,
        setIsBagOpen,
        addToBag,
        removeFromBag,
        clearBag,
        addProduct,
        updateProduct,
        deleteProduct,
        addCollection,
        updateCollection,
        deleteCollection,
        registerOrder,
        updateOrderStatus,
        updateSettings,
        resetStore,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
