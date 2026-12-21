import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Box,
  Check,
  Download,
  FolderKanban,
  Layers,
  Package,
  Plus,
  RotateCcw,
  RotateCw,
  Save,
  Settings as SettingsIcon,
  ShoppingBag,
  Trash2,
  Upload,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import {
  ALL_SIZES,
  AvailabilityStatus,
  BrandSettings,
  Collection,
  GallerySlotKey,
  JacketSize,
  OrderStatus,
  Product,
} from '@/types/brand';
import { fileToDataUrl } from '@/lib/storage';
import { cn, formatPrice, slugify } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type AdminTab = 'products' | 'collections' | 'orders' | 'settings';

const GALLERY_UPLOAD_SLOTS: { key: GallerySlotKey; label: string }[] = [
  { key: 'front', label: 'Front View' },
  { key: 'back', label: 'Back View' },
  { key: 'leftSide', label: 'Left Side' },
  { key: 'rightSide', label: 'Right Side' },
  { key: 'collar', label: 'Collar Close-Up' },
  { key: 'pockets', label: 'Pocket Details' },
  { key: 'embroidery', label: 'Amazigh Embroidery' },
  { key: 'fabricTexture', label: 'Fabric Texture' },
  { key: 'modelWorn', label: 'Worn by Model' },
];

const ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'confirmed',
  'in_production',
  'shipped',
  'delivered',
  'cancelled',
];

function createBlankProduct(collectionId: string, count: number): Product {
  const num = String(count + 1).padStart(2, '0');
  return {
    id: `prod-${Date.now()}`,
    slug: `new-jacket-${num}`,
    modelCode: `MODEL ${num}`,
    name: '',
    subtitle: '',
    collectionId,
    price: 490,
    description: '',
    colorway: 'Natural Jute / Terracotta',
    fabricComposition: '100% natural woven jute exterior · Cotton twill lining',
    craftsmanshipNotes: 'Hand-loomed Amazigh geometric panels finished in Marrakech.',
    shippingNotes: 'Worldwide express tracked courier delivery.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    stockBySize: { S: 2, M: 3, L: 2, XL: 1 },
    availabilityStatus: 'made_to_order',
    featured: false,
    isLimitedEdition: false,
    limitedQuantity: null,
    mediaStatus: 'prototype',
    mainImage: '/images/jackets/model-01-front.jpg',
    gallery: {},
    sequence360: [],
    accentHex: '#A84D32',
    createdAt: new Date().toISOString(),
  };
}

export const AdminDashboardPage: React.FC = () => {
  const {
    products,
    collections,
    orders,
    settings,
    addProduct,
    updateProduct,
    deleteProduct,
    addCollection,
    updateCollection,
    deleteCollection,
    updateOrderStatus,
    updateSettings,
    resetStore,
  } = useStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as AdminTab) || 'products';
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);

  // Product editor state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);

  // Collection editor state
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [isNewCollection, setIsNewCollection] = useState(false);

  // Settings draft state
  const [settingsDraft, setSettingsDraft] = useState<BrandSettings>(settings);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  useEffect(() => {
    const paramTab = searchParams.get('tab') as AdminTab | null;
    if (paramTab && ['products', 'collections', 'orders', 'settings'].includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const switchTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // --- Product Handlers ---
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) return;
    const prepared: Product = {
      ...editingProduct,
      slug: editingProduct.slug.trim() || slugify(editingProduct.name),
      gallery: {
        ...editingProduct.gallery,
        front: editingProduct.gallery.front || editingProduct.mainImage,
      },
    };
    if (isNewProduct) {
      await addProduct(prepared);
      showToast(`Created ${prepared.name}`);
    } else {
      await updateProduct(prepared);
      showToast(`Saved changes to ${prepared.name}`);
    }
    setEditingProduct(null);
    setIsNewProduct(false);
  };

  const toggleProductSize = (size: JacketSize) => {
    if (!editingProduct) return;
    const exists = editingProduct.availableSizes.includes(size);
    const nextSizes = exists
      ? editingProduct.availableSizes.filter((s) => s !== size)
      : [...editingProduct.availableSizes, size];
    setEditingProduct({ ...editingProduct, availableSizes: nextSizes });
  };

  const handleUploadMainImage = async (file: File | undefined) => {
    if (!file || !editingProduct) return;
    const dataUrl = await fileToDataUrl(file);
    setEditingProduct({
      ...editingProduct,
      mainImage: dataUrl,
      gallery: { ...editingProduct.gallery, front: dataUrl },
    });
  };

  const handleUploadGallerySlot = async (slot: GallerySlotKey, file: File | undefined) => {
    if (!file || !editingProduct) return;
    const dataUrl = await fileToDataUrl(file);
    setEditingProduct({
      ...editingProduct,
      gallery: { ...editingProduct.gallery, [slot]: dataUrl },
    });
  };

  const handleUpload360Sequence = async (files: FileList | null) => {
    if (!files || files.length === 0 || !editingProduct) return;
    const sorted = Array.from(files).sort((a, b) => a.name.localeCompare(b.name));
    const urls = await Promise.all(sorted.map((f) => fileToDataUrl(f)));
    setEditingProduct({
      ...editingProduct,
      sequence360: urls,
    });
    showToast(`Attached ${urls.length} frames to 360° turntable`);
  };

  const handleUpload3DModel = async (file: File | undefined) => {
    if (!file || !editingProduct) return;
    const dataUrl = await fileToDataUrl(file);
    setEditingProduct({
      ...editingProduct,
      model3dUrl: dataUrl,
    });
    showToast(`Attached 3D model (${file.name})`);
  };

  // --- Collection Handlers ---
  const handleSaveCollection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCollection || !editingCollection.name.trim()) return;
    const prepared: Collection = {
      ...editingCollection,
      slug: editingCollection.slug.trim() || slugify(editingCollection.name),
    };
    if (isNewCollection) {
      await addCollection(prepared);
      showToast(`Collection "${prepared.name}" created`);
    } else {
      await updateCollection(prepared);
      showToast(`Collection "${prepared.name}" updated`);
    }
    setEditingCollection(null);
    setIsNewCollection(false);
  };

  // --- Settings Handlers ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(settingsDraft);
    showToast('Atelier settings persisted to local database');
  };

  const handleExportBackup = () => {
    const payload = JSON.stringify({ products, collections, orders, settings }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `izuran-atelier-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-cream text-charcoal">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-jute/30">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-terracotta font-medium">
              PERSISTENT INDEXEDDB STORAGE · ATELIER CMS
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-charcoal mt-1">
              IZURAN Admin Studio
            </h1>
            <p className="text-xs text-charcoal-muted mt-1.5">
              Manage jackets, 9-angle photography, 360° sequences, GLB 3D models, collections,
              orders, and WhatsApp concierge settings without editing code.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleExportBackup}>
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </Button>
            <Button
              variant="subtle"
              size="sm"
              onClick={async () => {
                if (window.confirm('Reset catalog and settings to the initial IZURAN seed?')) {
                  await resetStore();
                  showToast('Catalog reset to seed defaults');
                }
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </Button>
            <Link to="/">
              <Button variant="primary" size="sm">
                View Live Storefront
              </Button>
            </Link>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] px-5 py-3 bg-forest text-cream text-xs uppercase tracking-[0.18em] shadow-editorial flex items-center gap-2 border border-jute/40">
            <Check className="w-4 h-4 text-jute-light" />
            <span>{toast}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 py-6 border-b border-jute/25">
          {(
            [
              { id: 'products', label: `Products (${products.length})`, icon: Package },
              { id: 'collections', label: `Collections (${collections.length})`, icon: FolderKanban },
              { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
              { id: 'settings', label: 'Brand & WhatsApp Settings', icon: SettingsIcon },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className={cn(
                  'inline-flex items-center gap-2 px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] border transition-colors',
                  activeTab === tab.id
                    ? 'bg-forest text-cream border-forest'
                    : 'bg-cream-200/50 text-charcoal border-jute/35 hover:border-charcoal'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ====================================================
            TAB 1: PRODUCTS MANAGEMENT
           ==================================================== */}
        {activeTab === 'products' && (
          <div className="py-8 space-y-8">
            {!editingProduct ? (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-3xl text-charcoal">Jacket Catalog</h2>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      setIsNewProduct(true);
                      setEditingProduct(
                        createBlankProduct(collections[0]?.id ?? 'col-atlas-origins', products.length)
                      );
                    }}
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Jacket</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((product) => {
                    const colName =
                      collections.find((c) => c.id === product.collectionId)?.name ?? 'Unassigned';
                    const galleryCount = Object.values(product.gallery).filter(Boolean).length;

                    return (
                      <div
                        key={product.id}
                        className="bg-cream-200/45 border border-jute/35 p-4 flex flex-col justify-between gap-4"
                      >
                        <div className="flex gap-4">
                          <img
                            src={product.mainImage}
                            alt={product.name}
                            className="w-24 h-32 object-cover bg-cream border border-jute/30 shrink-0"
                          />
                          <div className="min-w-0 flex-1 space-y-1.5">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-[10px] uppercase tracking-[0.2em] text-terracotta font-medium">
                                {product.modelCode}
                              </span>
                              {product.isLimitedEdition && (
                                <Badge variant="terracotta" className="text-[8px] px-1.5 py-0">
                                  Limited
                                </Badge>
                              )}
                            </div>
                            <h3 className="font-serif text-2xl text-charcoal truncate">
                              {product.name}
                            </h3>
                            <p className="text-xs text-charcoal-muted">{colName}</p>
                            <p className="text-sm font-semibold text-charcoal">
                              {formatPrice(product.price, settings.currency)}
                            </p>
                            <div className="flex flex-wrap gap-1.5 pt-1 text-[9px] uppercase tracking-[0.15em] text-charcoal-soft">
                              <span>{galleryCount}/9 Photos</span>
                              <span>·</span>
                              <span>{product.sequence360.length} 360° Frames</span>
                              {product.model3dUrl && (
                                <>
                                  <span>·</span>
                                  <span className="text-forest font-semibold">GLB Ready</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-jute/25">
                          <Link
                            to={`/product/${product.slug}`}
                            className="text-[10px] uppercase tracking-[0.18em] text-charcoal-muted hover:text-forest underline"
                          >
                            Preview Page
                          </Link>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setIsNewProduct(false);
                                setEditingProduct(product);
                              }}
                            >
                              Edit & Media
                            </Button>
                            <button
                              type="button"
                              aria-label={`Delete ${product.name}`}
                              onClick={async () => {
                                if (window.confirm(`Delete "${product.name}"?`)) {
                                  await deleteProduct(product.id);
                                  showToast(`Deleted ${product.name}`);
                                }
                              }}
                              className="w-9 h-9 flex items-center justify-center border border-jute/40 text-charcoal-muted hover:text-terracotta hover:border-terracotta transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              /* PRODUCT EDITOR FORM */
              <form onSubmit={handleSaveProduct} className="space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-jute/25">
                  <h2 className="font-serif text-3xl text-charcoal">
                    {isNewProduct ? 'Create New Jacket' : `Edit ${editingProduct.name}`}
                  </h2>
                  <div className="flex items-center gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setEditingProduct(null);
                        setIsNewProduct(false);
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" size="sm">
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Product</span>
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Core Details */}
                  <div className="lg:col-span-7 space-y-5 bg-cream-200/40 border border-jute/30 p-6">
                    <h3 className="text-xs uppercase tracking-[0.22em] text-forest font-semibold">
                      Core Information
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                          Model Code
                        </label>
                        <input
                          type="text"
                          required
                          value={editingProduct.modelCode}
                          onChange={(e) =>
                            setEditingProduct({ ...editingProduct, modelCode: e.target.value })
                          }
                          className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                          Product Name
                        </label>
                        <input
                          type="text"
                          required
                          value={editingProduct.name}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              name: e.target.value,
                              slug: isNewProduct ? slugify(e.target.value) : editingProduct.slug,
                            })
                          }
                          className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                        Editorial Subtitle
                      </label>
                      <input
                        type="text"
                        value={editingProduct.subtitle}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, subtitle: e.target.value })
                        }
                        className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                          Price ({settings.currency})
                        </label>
                        <input
                          type="number"
                          min={0}
                          required
                          value={editingProduct.price}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              price: Number(e.target.value),
                            })
                          }
                          className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                          Collection
                        </label>
                        <select
                          value={editingProduct.collectionId}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              collectionId: e.target.value,
                            })
                          }
                          className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                        >
                          {collections.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                          Availability
                        </label>
                        <select
                          value={editingProduct.availabilityStatus}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              availabilityStatus: e.target.value as AvailabilityStatus,
                            })
                          }
                          className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                        >
                          <option value="in_stock">In Stock</option>
                          <option value="made_to_order">Made-to-Order</option>
                          <option value="limited">Limited Release</option>
                          <option value="sold_out">Sold Out</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                        Description
                      </label>
                      <textarea
                        rows={3}
                        value={editingProduct.description}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, description: e.target.value })
                        }
                        className="w-full p-3 bg-cream border border-jute/45 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                          Colorway
                        </label>
                        <input
                          type="text"
                          value={editingProduct.colorway}
                          onChange={(e) =>
                            setEditingProduct({ ...editingProduct, colorway: e.target.value })
                          }
                          className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                          Media Classification
                        </label>
                        <select
                          value={editingProduct.mediaStatus}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              mediaStatus: e.target.value as Product['mediaStatus'],
                            })
                          }
                          className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                        >
                          <option value="reference">Signature Reference</option>
                          <option value="prototype">Atelier Concept Prototype</option>
                          <option value="photographed">Production Photographed</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                        Fabric & Craftsmanship Details
                      </label>
                      <textarea
                        rows={2}
                        value={editingProduct.fabricComposition}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            fabricComposition: e.target.value,
                          })
                        }
                        className="w-full p-3 bg-cream border border-jute/45 text-sm"
                      />
                    </div>

                    {/* Sizes & Stock */}
                    <div className="space-y-3 pt-2">
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted">
                        Available Sizes
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {ALL_SIZES.map((size) => {
                          const active = editingProduct.availableSizes.includes(size);
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => toggleProductSize(size)}
                              className={cn(
                                'px-4 py-2 text-xs border transition-colors',
                                active
                                  ? 'bg-forest text-cream border-forest'
                                  : 'bg-cream text-charcoal border-jute/40'
                              )}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Flags & Optional Limited Quantity */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-jute/25">
                      <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingProduct.featured}
                          onChange={(e) =>
                            setEditingProduct({ ...editingProduct, featured: e.target.checked })
                          }
                          className="accent-forest"
                        />
                        <span>Featured Piece</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingProduct.isLimitedEdition}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              isLimitedEdition: e.target.checked,
                            })
                          }
                          className="accent-forest"
                        />
                        <span>Limited Edition</span>
                      </label>
                      <div>
                        <label className="block text-[9px] uppercase tracking-[0.18em] text-charcoal-soft mb-1">
                          Edition Qty (Optional)
                        </label>
                        <input
                          type="number"
                          min={0}
                          placeholder="Not set"
                          value={editingProduct.limitedQuantity ?? ''}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              limitedQuantity: e.target.value ? Number(e.target.value) : null,
                            })
                          }
                          className="w-full h-9 px-2.5 bg-cream border border-jute/45 text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right: Images, 9-Angle Gallery, 360° Sequence & GLB 3D Model */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Main Image */}
                    <div className="p-5 bg-cream-200/40 border border-jute/30 space-y-3">
                      <h3 className="text-xs uppercase tracking-[0.22em] text-forest font-semibold">
                        Main Product Image
                      </h3>
                      <div className="flex items-center gap-4">
                        <img
                          src={editingProduct.mainImage}
                          alt="Main preview"
                          className="w-20 h-24 object-cover border border-jute/40 bg-cream"
                        />
                        <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-cream border border-jute/45 hover:border-charcoal text-xs uppercase tracking-[0.16em] cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Main Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleUploadMainImage(e.target.files?.[0])}
                          />
                        </label>
                      </div>
                    </div>

                    {/* 360° Sequence & GLB 3D Upload */}
                    <div className="p-5 bg-cream-200/40 border border-jute/30 space-y-4">
                      <h3 className="text-xs uppercase tracking-[0.22em] text-forest font-semibold">
                        360° Turntable & 3D Model Assets
                      </h3>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-1.5 font-medium">
                            <RotateCw className="w-3.5 h-3.5 text-terracotta" />
                            360° Image Sequence ({editingProduct.sequence360.length} frames)
                          </span>
                          {editingProduct.sequence360.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setEditingProduct({ ...editingProduct, sequence360: [] })
                              }
                              className="text-[10px] text-terracotta underline"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                        <label className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-cream border border-dashed border-jute/60 hover:border-forest text-xs cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Select 4–36 Ordered Angle Photos</span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={(e) => handleUpload360Sequence(e.target.files)}
                          />
                        </label>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-jute/25">
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-1.5 font-medium">
                            <Box className="w-3.5 h-3.5 text-forest" />
                            GLB / GLTF 3D Model{' '}
                            {editingProduct.model3dUrl ? '(Uploaded)' : '(None)'}
                          </span>
                          {editingProduct.model3dUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                setEditingProduct({ ...editingProduct, model3dUrl: undefined })
                              }
                              className="text-[10px] text-terracotta underline"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        <label className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-cream border border-dashed border-jute/60 hover:border-forest text-xs cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload .glb / .gltf File</span>
                          <input
                            type="file"
                            accept=".glb,.gltf"
                            className="hidden"
                            onChange={(e) => handleUpload3DModel(e.target.files?.[0])}
                          />
                        </label>
                      </div>
                    </div>

                    {/* 9 Distinct Photography Slots */}
                    <div className="p-5 bg-cream-200/40 border border-jute/30 space-y-3">
                      <h3 className="text-xs uppercase tracking-[0.22em] text-forest font-semibold">
                        9-Angle Real Product Photography
                      </h3>
                      <div className="grid grid-cols-3 gap-2.5">
                        {GALLERY_UPLOAD_SLOTS.map((slot) => {
                          const existing = editingProduct.gallery[slot.key];
                          return (
                            <label
                              key={slot.key}
                              className="relative aspect-[4/3] border border-jute/40 bg-cream overflow-hidden flex flex-col items-center justify-center text-center p-1.5 cursor-pointer hover:border-forest group"
                            >
                              {existing ? (
                                <>
                                  <img
                                    src={existing}
                                    alt={slot.label}
                                    className="w-full h-full object-cover"
                                  />
                                  <span className="absolute inset-x-0 bottom-0 bg-charcoal/75 text-cream text-[8px] uppercase tracking-wider py-0.5 truncate px-1">
                                    {slot.label}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Upload className="w-3.5 h-3.5 text-jute-dark mb-1" />
                                  <span className="text-[8px] uppercase tracking-wider text-charcoal-muted leading-tight">
                                    {slot.label}
                                  </span>
                                </>
                              )}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleUploadGallerySlot(slot.key, e.target.files?.[0])
                                }
                              />
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ====================================================
            TAB 2: COLLECTIONS MANAGEMENT
           ==================================================== */}
        {activeTab === 'collections' && (
          <div className="py-8 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-3xl text-charcoal">Collections</h2>
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setIsNewCollection(true);
                  setEditingCollection({
                    id: `col-${Date.now()}`,
                    slug: '',
                    name: '',
                    season: 'Edition III',
                    description: '',
                    coverImage: '/images/jackets/model-01-front.jpg',
                  });
                }}
              >
                <Plus className="w-4 h-4" />
                <span>New Collection</span>
              </Button>
            </div>

            {editingCollection && (
              <form
                onSubmit={handleSaveCollection}
                className="p-6 bg-cream-200/50 border border-jute/40 space-y-4 max-w-2xl"
              >
                <h3 className="font-serif text-2xl">
                  {isNewCollection ? 'Create Collection' : `Edit ${editingCollection.name}`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1">
                      Collection Name
                    </label>
                    <input
                      type="text"
                      required
                      value={editingCollection.name}
                      onChange={(e) =>
                        setEditingCollection({ ...editingCollection, name: e.target.value })
                      }
                      className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1">
                      Season / Edition
                    </label>
                    <input
                      type="text"
                      value={editingCollection.season}
                      onChange={(e) =>
                        setEditingCollection({ ...editingCollection, season: e.target.value })
                      }
                      className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={editingCollection.description}
                    onChange={(e) =>
                      setEditingCollection({ ...editingCollection, description: e.target.value })
                    }
                    className="w-full p-3 bg-cream border border-jute/45 text-sm"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <img
                    src={editingCollection.coverImage}
                    alt="Cover"
                    className="w-16 h-20 object-cover border border-jute/40"
                  />
                  <label className="inline-flex items-center gap-2 px-3 py-2 bg-cream border border-jute/45 text-xs uppercase tracking-[0.16em] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Cover Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = await fileToDataUrl(file);
                        setEditingCollection({ ...editingCollection, coverImage: url });
                      }}
                    />
                  </label>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <Button type="submit" variant="primary" size="sm">
                    Save Collection
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingCollection(null)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {collections.map((col) => {
                const count = products.filter((p) => p.collectionId === col.id).length;
                return (
                  <div
                    key={col.id}
                    className="p-5 bg-cream-200/40 border border-jute/35 flex gap-5 items-center"
                  >
                    <img
                      src={col.coverImage}
                      alt={col.name}
                      className="w-24 h-28 object-cover border border-jute/30 shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-terracotta">
                        {col.season} · {count} pieces
                      </p>
                      <h3 className="font-serif text-2xl text-charcoal">{col.name}</h3>
                      <p className="text-xs text-charcoal-muted line-clamp-2">{col.description}</p>
                      <div className="flex items-center gap-2 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setIsNewCollection(false);
                            setEditingCollection(col);
                          }}
                        >
                          Edit
                        </Button>
                        {collections.length > 1 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={async () => {
                              await deleteCollection(col.id);
                              showToast(`Deleted ${col.name}`);
                            }}
                          >
                            Delete
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ====================================================
            TAB 3: ORDERS MANAGEMENT
           ==================================================== */}
        {activeTab === 'orders' && (
          <div className="py-8 space-y-6">
            <h2 className="font-serif text-3xl text-charcoal">WhatsApp Order Inquiries</h2>

            {orders.length === 0 ? (
              <div className="p-12 border border-dashed border-jute/45 text-center space-y-2">
                <Layers className="w-8 h-8 text-jute mx-auto stroke-[1.25]" />
                <p className="font-serif text-2xl text-charcoal">No order inquiries logged yet</p>
                <p className="text-xs text-charcoal-muted">
                  Whenever a customer clicks “ORDER VIA WHATSAPP” on any jacket, the inquiry is
                  automatically recorded here for tracking.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto border border-jute/35 bg-cream-200/30">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-jute/30 text-[10px] uppercase tracking-[0.2em] text-charcoal-soft bg-cream-200/70">
                      <th className="p-4">Order ID</th>
                      <th className="p-4">Piece</th>
                      <th className="p-4">Size & Qty</th>
                      <th className="p-4">Total</th>
                      <th className="p-4">Date</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-jute/20 last:border-none">
                        <td className="p-4 font-mono font-medium text-charcoal">{order.id}</td>
                        <td className="p-4">
                          <span className="text-[10px] uppercase tracking-[0.16em] text-terracotta block">
                            {order.modelCode}
                          </span>
                          <span className="font-medium text-charcoal">{order.productName}</span>
                        </td>
                        <td className="p-4">
                          Size <strong>{order.size}</strong> × {order.quantity}
                        </td>
                        <td className="p-4 font-medium">
                          {formatPrice(order.totalPrice, order.currency)}
                        </td>
                        <td className="p-4 text-charcoal-muted">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <select
                            value={order.status}
                            onChange={async (e) => {
                              await updateOrderStatus(order.id, e.target.value as OrderStatus);
                              showToast(`Order ${order.id} updated`);
                            }}
                            className="h-9 px-2.5 bg-cream border border-jute/45 text-xs uppercase tracking-wider"
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st.replace('_', ' ')}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ====================================================
            TAB 4: SETTINGS (WHATSAPP, BRAND, CURRENCY, SHIPPING)
           ==================================================== */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="py-8 max-w-3xl space-y-6">
            <h2 className="font-serif text-3xl text-charcoal">Brand & WhatsApp Settings</h2>

            <div className="p-6 bg-cream-200/50 border border-jute/35 space-y-5">
              <div className="p-4 bg-forest text-cream space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.22em] text-jute-light">
                  WhatsApp Business Number (International Format, Digits Only — e.g. 212600000000)
                </label>
                <input
                  type="text"
                  placeholder="Enter your real WhatsApp number with country code..."
                  value={settingsDraft.whatsappNumber}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                  }
                  className="w-full h-11 px-3.5 bg-cream text-charcoal text-sm border border-jute/50"
                />
                <p className="text-[11px] text-cream/75">
                  Powers the floating WhatsApp concierge, header contact button, and pre-filled
                  product order buttons across the entire website.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                    Brand Name
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.brandName}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, brandName: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                    Store Currency
                  </label>
                  <select
                    value={settingsDraft.currency}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, currency: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                  >
                    <option value="EUR">EUR (€)</option>
                    <option value="USD">USD ($)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="MAD">MAD (Moroccan Dirham)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                    Atelier Location
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.atelierLocation}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, atelierLocation: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={settingsDraft.contactEmail}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, contactEmail: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                    Instagram Handle
                  </label>
                  <input
                    type="text"
                    value={settingsDraft.instagramHandle}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, instagramHandle: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                    Instagram Profile URL
                  </label>
                  <input
                    type="url"
                    value={settingsDraft.instagramUrl}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, instagramUrl: e.target.value })
                    }
                    className="w-full h-10 px-3 bg-cream border border-jute/45 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                  Shipping Information
                </label>
                <textarea
                  rows={2}
                  value={settingsDraft.shippingSummary}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, shippingSummary: e.target.value })
                  }
                  className="w-full p-3 bg-cream border border-jute/45 text-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal-muted mb-1.5">
                  Returns & Exchange Policy
                </label>
                <textarea
                  rows={2}
                  value={settingsDraft.returnsPolicy}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, returnsPolicy: e.target.value })
                  }
                  className="w-full p-3 bg-cream border border-jute/45 text-sm"
                />
              </div>

              <Button type="submit" variant="primary" size="lg">
                <Save className="w-4 h-4" />
                <span>Save All Settings</span>
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
