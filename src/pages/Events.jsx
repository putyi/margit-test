import { motion } from 'framer-motion'
import { MapPin, Clock, Tag, Calendar } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import PageTransition from '../components/PageTransition'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function isUpcoming(dateStr) {
  return new Date(dateStr) >= new Date()
}

export default function Events() {
  const { events } = useStore()

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-14 bg-surface">
        <div className="container-clay text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs tracking-[0.3em] uppercase text-accent mb-3"
          >
            In Person
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-primary mb-4"
          >
            Markets & Events
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted max-w-md mx-auto text-sm"
          >
            Come and meet the maker. See the work in person, discover new pieces, and take part in live demonstrations.
          </motion.p>
        </div>
      </section>

      {/* Timeline */}
      <section className="page-section">
        <div className="container-clay">
          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block"
              style={{ backgroundColor: 'var(--color-border)' }}
            />

            <div className="space-y-16">
              {events.map((event, i) => {
                const upcoming = isUpcoming(event.date)
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.55 }}
                    className={`relative grid md:grid-cols-2 gap-8 md:gap-16 items-center ${
                      i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                      <div
                        className="w-4 h-4 rounded-full border-2 border-background"
                        style={{ backgroundColor: upcoming ? 'var(--color-accent)' : 'var(--color-text-muted)' }}
                      />
                    </div>

                    {/* Image */}
                    <div className="aspect-[4/3] overflow-hidden rounded-sm">
                      <img
                        src={event.imagePath}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className={i % 2 === 1 ? 'md:text-right' : ''}>
                      {upcoming ? (
                        <span className="inline-block text-xs tracking-widest uppercase text-white bg-accent px-3 py-1 mb-4">
                          Upcoming
                        </span>
                      ) : (
                        <span className="inline-block text-xs tracking-widest uppercase text-muted border border-theme px-3 py-1 mb-4">
                          Past Event
                        </span>
                      )}

                      <h2 className="font-serif text-3xl text-primary mb-1">{event.title}</h2>
                      <p className="text-accent font-serif text-lg italic mb-5">{event.venue}</p>

                      <p className="text-muted text-sm leading-relaxed mb-6">{event.description}</p>

                      <div className={`space-y-2 mb-6 ${i % 2 === 1 ? 'md:flex md:flex-col md:items-end' : ''}`}>
                        <div className="flex items-center gap-2 text-sm text-muted">
                          <Calendar size={13} className="text-accent flex-shrink-0" />
                          <span>{formatDate(event.date)}{event.endDate !== event.date ? ` – ${formatDate(event.endDate)}` : ''}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted">
                          <MapPin size={13} className="text-accent flex-shrink-0" />
                          <span>{event.venue}, {event.city}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted">
                          <Clock size={13} className="text-accent flex-shrink-0" />
                          <span>{event.openingHours}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted">
                          <Tag size={13} className="text-accent flex-shrink-0" />
                          <span>Booth {event.boothNumber}</span>
                        </div>
                      </div>

                      {/* Highlights */}
                      <div>
                        <p className="text-xs tracking-widest uppercase text-muted mb-2">Highlights</p>
                        <ul className={`space-y-1 ${i % 2 === 1 ? 'md:text-right' : ''}`}>
                          {event.highlights.map((h, j) => (
                            <li key={j} className="text-sm text-primary flex items-center gap-2">
                              {i % 2 !== 1 && <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />}
                              {h}
                              {i % 2 === 1 && <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section bg-surface">
        <div className="container-clay text-center max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="font-serif text-2xl text-primary mb-3">
              Can't Make It in Person?
            </h3>
            <p className="text-muted text-sm mb-6">
              Browse the full collection online and reach out to enquire about availability and shipping.
            </p>
            <a href="/shop" className="btn-outline">
              Visit the Shop
            </a>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
