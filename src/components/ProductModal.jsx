import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Ruler, Layers, ShoppingBag } from 'lucide-react'

export default function ProductModal({ product, open, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-3xl bg-background rounded-sm shadow-2xl pointer-events-auto overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-surface hover:bg-surface-alt transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="grid md:grid-cols-2">
                {/* Image */}
                <div className="aspect-square md:aspect-auto bg-surface-alt overflow-hidden">
                  <img
                    src={product.imagePath}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted mb-2">{product.category}</p>
                    <h2 className="font-serif text-2xl md:text-3xl text-primary mb-3 leading-tight">
                      {product.name}
                    </h2>
                    <p className="text-2xl font-light text-accent mb-5">€{product.price}</p>
                    <p className="text-sm text-muted leading-relaxed mb-6">{product.description}</p>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-start gap-3">
                        <Layers size={14} className="text-accent mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-muted uppercase tracking-wide">Material</span>
                          <p className="text-sm text-primary">{product.material}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Ruler size={14} className="text-accent mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-xs text-muted uppercase tracking-wide">Dimensions</span>
                          <p className="text-sm text-primary">{product.dimensions}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="btn-primary w-full justify-center">
                      <ShoppingBag size={15} />
                      Enquire About This Piece
                    </button>
                    <p className="text-xs text-center text-muted">
                      Each piece is handmade and one-of-a-kind. Contact to check availability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
