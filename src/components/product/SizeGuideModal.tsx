import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Ruler, X } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: 'XS', chest: '104 cm / 40.9"', shoulder: '45 cm', length: '64 cm', sleeve: '60 cm' },
  { size: 'S', chest: '110 cm / 43.3"', shoulder: '47 cm', length: '66 cm', sleeve: '61.5 cm' },
  { size: 'M', chest: '116 cm / 45.7"', shoulder: '49 cm', length: '68 cm', sleeve: '63 cm' },
  { size: 'L', chest: '122 cm / 48.0"', shoulder: '51 cm', length: '70 cm', sleeve: '64.5 cm' },
  { size: 'XL', chest: '128 cm / 50.4"', shoulder: '53 cm', length: '72 cm', sleeve: '66 cm' },
  { size: 'XXL', chest: '134 cm / 52.8"', shoulder: '55 cm', length: '74 cm', sleeve: '67.5 cm' },
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ open, onClose }) => {
  const { t } = useLocale();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-espresso/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-ivory text-espresso border border-sand shadow-atelier p-6 sm:p-8 max-h-[88dvh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-sand/70">
              <div>
                <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-terracotta">
                  <Ruler className="w-3.5 h-3.5" />
                  <span>{t.sizeGuide.eyebrow}</span>
                </div>
                <h3 className="font-serif text-3xl text-espresso mt-1">{t.sizeGuide.title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Size Guide"
                className="w-9 h-9 rounded-full flex items-center justify-center border border-espresso/20 hover:bg-espresso hover:text-ivory transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-espresso-muted mt-4 leading-relaxed">{t.sizeGuide.note}</p>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-start border-collapse text-xs">
                <thead>
                  <tr className="border-b border-espresso/20 text-[10px] uppercase tracking-[0.16em] text-espresso-soft">
                    <th className="py-3 pe-4 text-start">{t.sizeGuide.size}</th>
                    <th className="py-3 px-3 text-start">{t.sizeGuide.chest}</th>
                    <th className="py-3 px-3 text-start">{t.sizeGuide.shoulder}</th>
                    <th className="py-3 px-3 text-start">{t.sizeGuide.length}</th>
                    <th className="py-3 ps-3 text-start">{t.sizeGuide.sleeve}</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_ROWS.map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-sand/50 last:border-none hover:bg-ivory-warm/70"
                    >
                      <td className="py-3 pe-4 font-semibold text-espresso" dir="ltr">
                        {row.size}
                      </td>
                      <td className="py-3 px-3 text-espresso-muted" dir="ltr">
                        {row.chest}
                      </td>
                      <td className="py-3 px-3 text-espresso-muted" dir="ltr">
                        {row.shoulder}
                      </td>
                      <td className="py-3 px-3 text-espresso-muted" dir="ltr">
                        {row.length}
                      </td>
                      <td className="py-3 ps-3 text-espresso-muted" dir="ltr">
                        {row.sleeve}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
