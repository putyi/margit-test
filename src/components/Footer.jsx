import { NavLink } from 'react-router-dom'
import { Heart, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-theme mt-auto">
      <div className="container-clay py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl text-primary mb-3">The Magic of Clay</h3>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Handcrafted ceramics made with twenty years of passion, rooted in the joy of the earth.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-muted mb-4">Navigate</h4>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/shop', 'Shop'], ['/events', 'Events']].map(([to, label]) => (
                <li key={to}>
                  <NavLink to={to} end={to === '/'} className="text-sm text-muted hover:text-primary transition-colors">
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-muted mb-4">Find Me</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted">
                <MapPin size={14} className="text-accent flex-shrink-0" />
                Budapest, Hungary
              </li>
              <li>
                <a href="mailto:hello@magicofclay.hu" className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors">
                  <Mail size={14} className="text-accent flex-shrink-0" />
                  hello@magicofclay.hu
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors">
                  <Heart size={14} className="text-accent flex-shrink-0" />
                  @magicofclay
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-theme flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted">© 2025 The Magic of Clay. All rights reserved.</p>
          <p className="text-xs text-muted italic font-serif">Each piece, made with love.</p>
        </div>
      </div>
    </footer>
  )
}
