import { useState } from 'react'
import { Eye } from 'lucide-react'
import { motion } from 'framer-motion'
import ProductModal from './ProductModal'

export default function ProductCard({ product }) {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <motion.article
        layout
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3 }}
        className="group relative bg-surface rounded-sm overflow-hidden card-hover cursor-pointer"
        onClick={() => setModalOpen(true)}
      >
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-surface-alt">
          <img
            src={product.imagePath}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/25 transition-colors duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200">
              <div className="bg-background/90 backdrop-blur-sm rounded-full p-3">
                <Eye size={18} className="text-accent" />
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs tracking-widest uppercase text-muted mb-1">{product.category}</p>
          <h3 className="font-serif text-base text-primary leading-snug mb-1">{product.name}</h3>
          <p className="text-sm font-medium text-accent">€{product.price}</p>
        </div>
      </motion.article>

      <ProductModal product={product} open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
