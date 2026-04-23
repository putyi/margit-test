import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { StoreProvider } from './context/StoreContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Events from './pages/Events'
import Admin from './pages/Admin'

export default function App() {
  const location = useLocation()

  return (
    <ThemeProvider>
      <StoreProvider>
        <Layout>
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/events" element={<Events />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </AnimatePresence>
        </Layout>
      </StoreProvider>
    </ThemeProvider>
  )
}
