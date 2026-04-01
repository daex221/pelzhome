import { Link } from 'react-router-dom'
import { House, InstagramLogo, WhatsappLogo, Phone, Envelope, MapPin, ArrowRight } from '@phosphor-icons/react'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/apartments', label: 'Apartments' },
  { to: '/apartments?type=short', label: 'Short Stay' },
  { to: '/apartments?type=long', label: 'Long Stay' },
  { to: '/services', label: 'Car & Boat Hire' },
  { to: '/contact', label: 'Contact Us' },
]

const locations = [
  'Lekki Phase 1',
  'Victoria Island',
  'Ikoyi',
  'Oniru Estate',
  'Ajah',
  'Gbagada',
]

export default function Footer() {
  return (
    <footer className="bg-charcoal-dark text-white">
      {/* CTA Strip */}
      <div className="bg-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-display text-2xl font-semibold text-white">Ready to find your Lagos home?</p>
              <p className="font-body text-white/80 mt-1 text-sm">Premium serviced apartments waiting for you.</p>
            </div>
            <Link
              to="/apartments"
              className="flex items-center gap-2 bg-white text-orange font-body font-semibold px-6 py-3 rounded-full transition-spring hover:bg-orange-dark hover:text-white shrink-0"
            >
              Browse All Apartments
              <ArrowRight weight="bold" size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-10 h-10 bg-orange rounded-lg flex items-center justify-center group-hover:scale-105 transition-spring">
                <House weight="fill" size={22} color="#fff" />
              </div>
              <span className="font-body font-bold text-xl tracking-tight">
                <span className="text-white">PELZ</span>
                <span className="text-orange">HOME</span>
              </span>
            </Link>
            <p className="font-body text-white/60 text-sm leading-relaxed max-w-[240px]">
              Lagos's most trusted serviced apartment brand. Short stay and long stay, fully furnished and ready.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com/pelzhome"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/8 rounded-xl flex items-center justify-center text-white/60 hover:bg-orange hover:text-white transition-spring"
                aria-label="Instagram"
              >
                <InstagramLogo weight="fill" size={18} />
              </a>
              <a
                href="https://wa.me/2348000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/8 rounded-xl flex items-center justify-center text-white/60 hover:bg-[#25D366] hover:text-white transition-spring"
                aria-label="WhatsApp"
              >
                <WhatsappLogo weight="fill" size={18} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-body font-semibold text-sm tracking-widest uppercase text-white/40 mb-5">
              Navigate
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-white/60 hover:text-orange transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200">
                      <ArrowRight size={12} weight="bold" />
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-body font-semibold text-sm tracking-widest uppercase text-white/40 mb-5">
              Locations
            </h4>
            <ul className="space-y-3">
              {locations.map((loc) => (
                <li key={loc}>
                  <Link
                    to={`/apartments?location=${encodeURIComponent(loc)}`}
                    className="font-body text-sm text-white/60 hover:text-orange transition-colors duration-200"
                  >
                    {loc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-sm tracking-widest uppercase text-white/40 mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+2348000000000"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-orange transition-spring">
                    <Phone weight="fill" size={14} className="text-white/60 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="font-body text-xs text-white/40 mb-0.5">Call / WhatsApp</p>
                    <p className="font-body text-sm text-white/80 group-hover:text-orange transition-colors">
                      +234 800 000 0000
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@pelzhome.com"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-orange transition-spring">
                    <Envelope weight="fill" size={14} className="text-white/60 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="font-body text-xs text-white/40 mb-0.5">Email</p>
                    <p className="font-body text-sm text-white/80 group-hover:text-orange transition-colors">
                      hello@pelzhome.com
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin weight="fill" size={14} className="text-white/60" />
                  </div>
                  <div>
                    <p className="font-body text-xs text-white/40 mb-0.5">Office</p>
                    <p className="font-body text-sm text-white/80 leading-relaxed">
                      14 Admiralty Way,<br />
                      Lekki Phase 1, Lagos
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/30">
            © {new Date().getFullYear()} PelzHome. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="font-body text-xs text-white/30 hover:text-white/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-body text-xs text-white/30 hover:text-white/60 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
