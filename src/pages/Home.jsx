import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ProductCard'
import PageTransition from '../components/PageTransition'

const storyText = `I was a little girl when my parents built a house. I molded my first figures from the clay that came out of the ground when the foundation of the house was dug out. Clay enchanted me then and there. Later, as an adult, I graduated from the University of Fine Arts and have been creating my own works of art for twenty years, but the passion and magic created by clay still accompanies me. I would like to share this experience with you, hoping that you will feel good here too!`

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Home() {
  const { products } = useStore()
  const featured = products.slice(0, 6)

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/heading-image/header-photo.jpg"
            alt="Clay studio"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(28,20,16,0.72) 0%, rgba(28,20,16,0.4) 50%, rgba(28,20,16,0.65) 100%)'
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 container-clay py-32">
          <div className="max-w-2xl">
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="initial"
              animate="animate"
              className="text-xs tracking-[0.3em] uppercase text-terracotta mb-6"
            >
              Handcrafted Ceramics · Budapest
            </motion.p>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="initial"
              animate="animate"
              className="font-serif text-4xl md:text-6xl lg:text-7xl text-cream leading-tight mb-8"
            >
              The Magic<br />
              <em>of Clay</em>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="initial"
              animate="animate"
              className="text-cream/80 text-base md:text-lg leading-relaxed mb-10 max-w-lg font-light"
            >
              {storyText.slice(0, 180)}…
            </motion.p>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="initial"
              animate="animate"
              className="flex flex-wrap gap-4"
            >
              <Link to="/shop" className="btn-primary">
                Explore the Shop <ArrowRight size={15} />
              </Link>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-cream/80 hover:text-cream border-b border-cream/30 hover:border-cream/70 pb-0.5 transition-all"
              >
                Upcoming Events
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="w-0.5 h-8 bg-cream/30"
          />
        </motion.div>
      </section>

      {/* About / Story */}
      <section className="page-section bg-surface">
        <div className="container-clay">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">My Story</p>
              <h2 className="font-serif text-3xl md:text-4xl text-primary mb-6 leading-tight">
                A Lifelong Enchantment<br />
                <em>with Earth</em>
              </h2>
              <div className="space-y-4 text-muted text-sm md:text-base leading-relaxed">
                {storyText.split('. ').map((s, i) => (
                  <p key={i}>{s}{i < storyText.split('. ').length - 1 ? '.' : ''}</p>
                ))}
                <p className="font-serif text-primary italic">Thank you for visiting!</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-sm">
                <img
                  src="/assets/products/648736500_10236021715475591_6868807606230220674_n.jpg"
                  alt="Pottery at work"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative accent */}
              <div
                className="absolute -bottom-4 -left-4 w-24 h-24 rounded-sm -z-10"
                style={{ backgroundColor: 'var(--color-accent-light)' }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container-clay py-12">
        <div className="divider-ornamental">
          <Sparkles size={14} className="text-accent" />
        </div>
      </div>

      {/* Featured Products */}
      <section className="page-section">
        <div className="container-clay">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">The Collection</p>
            <h2 className="font-serif text-3xl md:text-4xl text-primary mb-4">Featured Ceramics</h2>
            <p className="text-muted max-w-md mx-auto text-sm">
              Each piece begins as a lump of raw earth and ends as something you live with daily.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-10">
            {featured.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/shop" className="btn-outline">
              View All Pieces <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Events teaser */}
      <section className="page-section bg-surface">
        <div className="container-clay text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">Meet in Person</p>
            <h2 className="font-serif text-3xl md:text-4xl text-primary mb-4">
              Find Me at the Market
            </h2>
            <p className="text-muted max-w-md mx-auto text-sm mb-8">
              Visit the Christmas Market at Vörösmarty Square or the Spring Pottery Fair at Akvárium Klub. See the work in person, meet the maker.
            </p>
            <Link to="/events" className="btn-primary">
              See Events <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
