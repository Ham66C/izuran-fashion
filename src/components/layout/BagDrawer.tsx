import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/lib/utils';
import { sanitizePhoneNumber } from '@/lib/whatsapp';
import { Button } from '@/components/ui/button';

export const BagDrawer: React.FC = () => {
  const { bag, products, settings, isBagOpen, setIsBagOpen, removeFromBag, clearBag, registerOrder } =
    useStore();
  const navigate = useNavigate();

  const items = bag
    .map((entry) => {
      const product = products.find((p) => p.id === entry.productId);
      return product ? { ...entry, product } : null;
    })
    .filter(Boolean) as Array<{
    id: string;
    productId: string;
    size: (typeof bag)[number]['size'];
    quantity: number;
    product: (typeof products)[number];
  }>;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckoutWhatsApp = async () => {
    if (items.length === 0) return;

    for (const item of items) {
      await registerOrder({
        productId: item.product.id,
        productName: item.product.name,
        modelCode: item.product.modelCode,
        size: item.size,
        quantity: item.quantity,
        unitPrice: item.product.price,
        totalPrice: item.product.price * item.quantity,
        currency: settings.currency,
      });
    }

    const cleanNum = sanitizePhoneNumber(settings.whatsappNumber);
    const lines = [
      `Hello ${settings.brandName} Atelier,`,
      '',
      `I would like to order the following selection:`,
      ...items.map(
        (i) =>
          `• ${i.product.modelCode} — ${i.product.name} | Size: ${i.size} | Qty: ${i.quantity} | ${formatPrice(
            i.product.price * i.quantity,
            settings.currency
          )}`
      ),
      '',
      `Estimated Total: ${formatPrice(subtotal, settings.currency)}`,
      `Please confirm availability and delivery details.`,
    ].join('\n');

    if (cleanNum) {
      window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
      clearBag();
      setIsBagOpen(false);
    } else {
      setIsBagOpen(false);
      navigate('/admin?tab=settings');
    }
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsBagOpen(false)}
          className="fixed inset-0 z-[70] bg-charcoal/50 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute top-0 right-0 bottom-0 w-full max-w-md bg-cream border-l border-jute/30 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-jute/25 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-forest" />
                <h2 className="font-serif text-2xl text-charcoal">Atelier Selection</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                aria-label="Close Selection Bag"
                className="w-9 h-9 flex items-center justify-center border border-jute/35 hover:border-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-jute mb-4 stroke-[1.25]" />
                  <p className="font-serif text-2xl text-charcoal">Your selection is empty</p>
                  <p className="text-xs text-charcoal-muted mt-2 max-w-xs">
                    Explore our hanging exhibition and select a silhouette to add it to your
                    WhatsApp atelier order.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 pb-5 border-b border-jute/20 last:border-none"
                  >
                    <Link
                      to={`/product/${item.product.slug}`}
                      onClick={() => setIsBagOpen(false)}
                      className="w-20 h-24 shrink-0 bg-cream-200 border border-jute/30 overflow-hidden"
                    >
                      <img
                        src={item.product.mainImage}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal-soft">
                        {item.product.modelCode}
                      </p>
                      <h3 className="font-serif text-xl text-charcoal truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-charcoal-muted mt-1">
                        Size: <strong className="text-charcoal">{item.size}</strong> · Qty:{' '}
                        <strong className="text-charcoal">{item.quantity}</strong>
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm font-medium text-charcoal">
                          {formatPrice(item.product.price * item.quantity, settings.currency)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromBag(item.id)}
                          aria-label="Remove item"
                          className="text-charcoal-soft hover:text-terracotta transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-jute/25 bg-cream-200/50 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-charcoal-muted">
                    Estimated Total
                  </span>
                  <span className="font-serif text-2xl text-charcoal">
                    {formatPrice(subtotal, settings.currency)}
                  </span>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={handleCheckoutWhatsApp}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {settings.whatsappNumber
                      ? 'Order Selection via WhatsApp'
                      : 'Configure WhatsApp in Admin'}
                  </span>
                </Button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
