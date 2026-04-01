'use client'
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { House, List, X, Phone } from '@phosphor-icons/react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/apartments', label: 'Apartments' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
            >
              <div className="w-9 h-9 bg-orange rounded-lg flex items-center justify-center transition-spring group-hover:scale-105">
                <House weight="fill" size={20} color="#fff" />
              </div>
              <span className="font-body font-bold text-xl tracking-tight">
                <span className={`transition-colors duration-300 ${scrolled ? 'text-charcoal' : 'text-white'} group-hover:text-charcoal`}>
                  PELZ
                </span>
                <span className="text-orange">HOME</span>
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-body text-sm font-medium transition-all duration-200 relative group ${
                    location.pathname === link.to
                      ? 'text-orange'
                      : scrolled
                      ? 'text-charcoal hover:text-orange'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-orange transition-all duration-300 ${
                      location.pathname === link.to ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              ))}

              <Link
                to="/contact"
                className="flex items-center gap-2 bg-orange text-white font-body font-medium text-sm px-5 py-2.5 rounded-full transition-spring hover:bg-orange-dark hover:shadow-orange active:scale-[0.98]"
              >
                <Phone weight="fill" size={14} />
                Book a Stay
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-charcoal hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {open ? <X size={24} weight="bold" /> : <List size={24} weight="bold" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-40 w-72 bg-white shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange rounded-lg flex items-center justify-center">
                  <House weight="fill" size={16} color="#fff" />
                </div>
                <span className="font-body font-bold text-lg">
                  <span className="text-charcoal">PELZ</span>
                  <span className="text-orange">HOME</span>
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-2 rounded-lg text-charcoal hover:bg-gray-100"
              >
                <X size={20} weight="bold" />
              </button>
            </div>

            <nav className="flex-1 px-6 py-8 flex flex-col gap-2">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={link.to}
                    className={`block py-3.5 px-4 rounded-xl font-body font-medium text-base transition-all duration-200 ${
                      location.pathname === link.to
                        ? 'bg-orange/8 text-orange'
                        : 'text-charcoal hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="px-6 py-6 border-t border-gray-100">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 w-full bg-orange text-white font-body font-medium py-3.5 rounded-full transition-spring hover:bg-orange-dark"
              >
                <Phone weight="fill" size={16} />
                Book a Stay
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-30 bg-charcoal/40 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  )
}
