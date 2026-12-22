import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Ruler, X } from 'lucide-react';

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

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ open, onClose }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-espresso/55 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl bg-ivory text-espresso border border-sand shadow-atelier p-6 sm:p-8"
        >
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-sand/70">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-terracotta">
                <Ruler className="w-3.5 h-3.5" />
                <span>Atelier Measurements</span>
              </div>
              <h3 className="font-serif text-3xl text-espresso mt-1">Size & Fit Guide</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Size Guide"
              className="w-9 h-9 flex items-center justify-center border border-sand-dark/50 hover:border-espresso"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-espresso-muted mt-4 leading-relaxed">
            Measurements are taken flat across the outer natural jute shell. Choose your usual size
            for a relaxed tailored drape, or mention your measurements in WhatsApp for guidance.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-espresso/20 text-[10px] uppercase tracking-[0.2em] text-espresso-soft">
                  <th className="py-3 pr-4">Size</th>
                  <th className="py-3 px-3">Chest</th>
                  <th className="py-3 px-3">Shoulder</th>
                  <th className="py-3 px-3">Back Length</th>
                  <th className="py-3 pl-3">Sleeve</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_ROWS.map((row) => (
                  <tr
                    key={row.size}
                    className="border-b border-sand/50 last:border-none hover:bg-ivory-warm/70"
                  >
                    <td className="py-3 pr-4 font-semibold text-espresso">{row.size}</td>
                    <td className="py-3 px-3 text-espresso-muted">{row.chest}</td>
                    <td className="py-3 px-3 text-espresso-muted">{row.shoulder}</td>
                    <td className="py-3 px-3 text-espresso-muted">{row.length}</td>
                    <td className="py-3 pl-3 text-espresso-muted">{row.sleeve}</td>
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
