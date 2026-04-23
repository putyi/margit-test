import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Plus, Save, Eye, EyeOff, Package, CalendarDays, CheckCircle } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import PageTransition from '../components/PageTransition'

const ADMIN_PASSWORD = 'clay2025'

const CATEGORIES = ['vases', 'bowls', 'mugs', 'plates', 'kitchen', 'sets', 'decorative', 'planters']

const emptyProduct = {
  name: '',
  description: '',
  price: '',
  material: '',
  dimensions: '',
  category: 'vases',
  imagePath: '',
}

export default function Admin() {
  const { products, events, addProduct, updateEvent } = useStore()

  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [pwError, setPwError] = useState('')
  const [showPw, setShowPw] = useState(false)

  const [activeTab, setActiveTab] = useState('products')
  const [newProduct, setNewProduct] = useState(emptyProduct)
  const [productSaved, setProductSaved] = useState(false)

  const [editingEvent, setEditingEvent] = useState(null)
  const [eventSaved, setEventSaved] = useState(null)

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true)
    } else {
      setPwError('Incorrect password. Try "clay2025".')
    }
  }

  const handleAddProduct = (e) => {
    e.preventDefault()
    addProduct({ ...newProduct, price: parseFloat(newProduct.price) })
    setNewProduct(emptyProduct)
    setProductSaved(true)
    setTimeout(() => setProductSaved(false), 3000)
  }

  const handleSaveEvent = (eventId) => {
    updateEvent(eventId, editingEvent)
    setEventSaved(eventId)
    setTimeout(() => setEventSaved(null), 3000)
    setEditingEvent(null)
  }

  if (!authenticated) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center bg-surface px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent-light mb-4">
                <Lock size={22} className="text-accent" />
              </div>
              <h1 className="font-serif text-2xl text-primary mb-1">Admin Access</h1>
              <p className="text-sm text-muted">Studio management dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="bg-background border border-theme rounded-sm p-6 space-y-4">
              <div>
                <label className="block text-xs tracking-widest uppercase text-muted mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={e => { setPassword(e.target.value); setPwError('') }}
                    className="w-full pr-10 pl-4 py-2.5 bg-surface border border-theme rounded-sm text-sm text-primary focus:outline-none focus:border-accent transition-colors"
                    placeholder="Enter password"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(s => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
                  >
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {pwError && <p className="text-xs text-red-500 mt-1.5">{pwError}</p>}
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                <Lock size={14} /> Enter Dashboard
              </button>
            </form>

            <p className="text-center text-xs text-muted mt-4">
              Hint: the password is <code className="bg-surface px-1 py-0.5 rounded">clay2025</code>
            </p>
          </motion.div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="pt-24 pb-16">
        <div className="container-clay">
          {/* Header */}
          <div className="mb-10">
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-2">Admin</p>
            <h1 className="font-serif text-3xl md:text-4xl text-primary mb-1">Studio Dashboard</h1>
            <p className="text-muted text-sm">Manage your products and events</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Total Products', value: products.length, icon: Package },
              { label: 'Categories', value: CATEGORIES.length, icon: Package },
              { label: 'Events', value: events.length, icon: CalendarDays },
              { label: 'Avg. Price', value: `€${Math.round(products.reduce((s, p) => s + p.price, 0) / products.length)}`, icon: Package },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-surface border border-theme rounded-sm p-4">
                <p className="text-xs text-muted uppercase tracking-wider mb-1">{label}</p>
                <p className="font-serif text-2xl text-primary">{value}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 border-b border-theme mb-8">
            {[{ id: 'products', label: 'Add Product', icon: Package }, { id: 'events', label: 'Edit Events', icon: CalendarDays }].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm border-b-2 transition-all -mb-px ${
                  activeTab === tab.id
                    ? 'border-accent text-accent'
                    : 'border-transparent text-muted hover:text-primary'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Add Product */}
            {activeTab === 'products' && (
              <motion.div
                key="products"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.2 }}
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="font-serif text-xl text-primary mb-6 flex items-center gap-2">
                      <Plus size={16} className="text-accent" /> Add New Product
                    </h2>

                    <form onSubmit={handleAddProduct} className="space-y-4">
                      {[
                        { key: 'name', label: 'Product Name', placeholder: 'e.g. Speckled Earth Vase', required: true },
                        { key: 'price', label: 'Price (EUR)', placeholder: 'e.g. 78', type: 'number', required: true },
                        { key: 'material', label: 'Material', placeholder: 'e.g. Stoneware, natural ash glaze', required: true },
                        { key: 'dimensions', label: 'Dimensions', placeholder: 'e.g. H 28 cm × Ø 12 cm', required: true },
                        { key: 'imagePath', label: 'Image Path', placeholder: '/assets/products/filename.jpg' },
                      ].map(({ key, label, placeholder, type = 'text', required }) => (
                        <div key={key}>
                          <label className="block text-xs tracking-widest uppercase text-muted mb-1.5">{label}</label>
                          <input
                            type={type}
                            value={newProduct[key]}
                            onChange={e => setNewProduct(p => ({ ...p, [key]: e.target.value }))}
                            placeholder={placeholder}
                            required={required}
                            className="w-full px-4 py-2.5 bg-surface border border-theme rounded-sm text-sm text-primary placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                          />
                        </div>
                      ))}

                      <div>
                        <label className="block text-xs tracking-widest uppercase text-muted mb-1.5">Category</label>
                        <select
                          value={newProduct.category}
                          onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}
                          className="w-full px-4 py-2.5 bg-surface border border-theme rounded-sm text-sm text-primary focus:outline-none focus:border-accent transition-colors"
                        >
                          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs tracking-widest uppercase text-muted mb-1.5">Description</label>
                        <textarea
                          value={newProduct.description}
                          onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))}
                          rows={4}
                          placeholder="Describe the piece — technique, glaze, feel, use…"
                          required
                          className="w-full px-4 py-2.5 bg-surface border border-theme rounded-sm text-sm text-primary placeholder:text-muted focus:outline-none focus:border-accent transition-colors resize-y"
                        />
                      </div>

                      <button type="submit" className="btn-primary w-full justify-center">
                        <Plus size={15} /> Add to Collection
                      </button>

                      <AnimatePresence>
                        {productSaved && (
                          <motion.p
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400"
                          >
                            <CheckCircle size={14} /> Product added to the collection!
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </form>
                  </div>

                  {/* Recent products preview */}
                  <div>
                    <h3 className="font-serif text-lg text-primary mb-4">Recent Products</h3>
                    <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                      {products.slice(0, 8).map(p => (
                        <div key={p.id} className="flex items-center gap-3 bg-surface border border-theme rounded-sm p-3">
                          <div className="w-12 h-12 rounded-sm overflow-hidden flex-shrink-0 bg-surface-alt">
                            <img src={p.imagePath} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-primary truncate">{p.name}</p>
                            <p className="text-xs text-muted">{p.category} · €{p.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Edit Events */}
            {activeTab === 'events' && (
              <motion.div
                key="events"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {events.map(event => (
                  <div key={event.id} className="bg-surface border border-theme rounded-sm overflow-hidden">
                    <div className="flex items-center justify-between p-5 border-b border-theme">
                      <div>
                        <h3 className="font-serif text-lg text-primary">{event.title}</h3>
                        <p className="text-sm text-muted">{event.venue}</p>
                      </div>
                      {editingEvent?.id === event.id ? (
                        <div className="flex gap-2">
                          <button onClick={() => setEditingEvent(null)} className="btn-outline py-1 px-3 text-xs">
                            Cancel
                          </button>
                          <button onClick={() => handleSaveEvent(event.id)} className="btn-primary py-1 px-3 text-xs">
                            <Save size={12} /> Save
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setEditingEvent({ ...event })}
                          className="btn-outline py-1 px-3 text-xs"
                        >
                          Edit
                        </button>
                      )}
                    </div>

                    <div className="p-5">
                      {editingEvent?.id === event.id ? (
                        <div className="space-y-4">
                          {[
                            { key: 'title', label: 'Event Title' },
                            { key: 'venue', label: 'Venue' },
                            { key: 'city', label: 'City' },
                            { key: 'date', label: 'Start Date', type: 'date' },
                            { key: 'endDate', label: 'End Date', type: 'date' },
                            { key: 'openingHours', label: 'Opening Hours' },
                            { key: 'boothNumber', label: 'Booth Number' },
                          ].map(({ key, label, type = 'text' }) => (
                            <div key={key} className="grid md:grid-cols-3 gap-2 items-center">
                              <label className="text-xs tracking-widest uppercase text-muted">{label}</label>
                              <input
                                type={type}
                                value={editingEvent[key] || ''}
                                onChange={e => setEditingEvent(ev => ({ ...ev, [key]: e.target.value }))}
                                className="md:col-span-2 px-3 py-2 bg-background border border-theme rounded-sm text-sm text-primary focus:outline-none focus:border-accent transition-colors"
                              />
                            </div>
                          ))}
                          <div className="grid md:grid-cols-3 gap-2 items-start">
                            <label className="text-xs tracking-widest uppercase text-muted pt-2">Description</label>
                            <textarea
                              value={editingEvent.description || ''}
                              onChange={e => setEditingEvent(ev => ({ ...ev, description: e.target.value }))}
                              rows={3}
                              className="md:col-span-2 px-3 py-2 bg-background border border-theme rounded-sm text-sm text-primary focus:outline-none focus:border-accent transition-colors resize-y"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2 text-sm">
                            <p className="text-muted">
                              <span className="text-primary font-medium">Date: </span>
                              {event.date}
                              {event.endDate !== event.date ? ` → ${event.endDate}` : ''}
                            </p>
                            <p className="text-muted">
                              <span className="text-primary font-medium">Hours: </span>
                              {event.openingHours}
                            </p>
                            <p className="text-muted">
                              <span className="text-primary font-medium">Booth: </span>
                              {event.boothNumber}
                            </p>
                          </div>
                          <p className="text-sm text-muted line-clamp-3">{event.description}</p>
                        </div>
                      )}

                      <AnimatePresence>
                        {eventSaved === event.id && (
                          <motion.p
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 mt-3"
                          >
                            <CheckCircle size={14} /> Event updated successfully!
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  )
}
