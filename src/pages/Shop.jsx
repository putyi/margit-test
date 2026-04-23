import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ProductCard'
import PageTransition from '../components/PageTransition'

const CATEGORIES = ['all', 'vases', 'bowls', 'mugs', 'plates', 'kitchen', 'sets', 'decorative', 'planters']

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
]

export default function Shop() {
  const { products } = useStore()
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let list = products
    if (category !== 'all') list = list.filter(p => p.category === category)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
      )
    }
    switch (sort) {
      case 'price-asc': return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price)
      case 'name-asc': return [...list].sort((a, b) => a.name.localeCompare(b.name))
      default: return list
    }
  }, [products, category, search, sort])

  return (
    <PageTransition>
      {/* Page header */}
      <section className="pt-32 pb-12 bg-surface">
        <div className="container-clay text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs tracking-[0.3em] uppercase text-accent mb-3"
          >
            Handmade in Budapest
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-primary mb-4"
          >
            The Shop
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted max-w-md mx-auto text-sm"
          >
            {products.length} unique handcrafted pieces. Click any piece for details.
          </motion.p>
        </div>
      </section>

      {/* Filters bar */}
      <section className="sticky top-16 md:top-20 z-30 bg-background/95 backdrop-blur-sm border-b border-theme">
        <div className="container-clay py-4">
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search pieces…"
                className="w-full pl-9 pr-4 py-2 bg-surface border border-theme rounded-sm text-sm text-primary placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            {/* Category pills */}
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1 text-xs tracking-wider uppercase rounded-full border transition-all duration-200 ${
                    category === cat
                      ? 'bg-accent text-white border-accent'
                      : 'border-theme text-muted hover:border-accent hover:text-accent bg-transparent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2 ml-auto">
              <SlidersHorizontal size={14} className="text-muted" />
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="bg-surface border border-theme rounded-sm px-3 py-2 text-sm text-primary focus:outline-none focus:border-accent transition-colors cursor-pointer"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="page-section">
        <div className="container-clay">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted">
              <p className="font-serif text-2xl mb-2">No pieces found</p>
              <p className="text-sm">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <>
              <p className="text-xs text-muted mb-6">{filtered.length} piece{filtered.length !== 1 ? 's' : ''}</p>
              <motion.div
                layout
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
              >
                <AnimatePresence>
                  {filtered.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
