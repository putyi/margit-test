import { createContext, useContext, useState } from 'react'
import initialData from '../data/store.json'

const StoreContext = createContext()

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(initialData.products)
  const [events, setEvents] = useState(initialData.events)

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      imagePath: product.imagePath || '/assets/products/placeholder.jpg',
    }
    setProducts(prev => [newProduct, ...prev])
  }

  const updateEvent = (id, updates) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e))
  }

  return (
    <StoreContext.Provider value={{ products, events, addProduct, updateEvent }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => useContext(StoreContext)
