'use client'
import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, X, MagnifyingGlass } from '@phosphor-icons/react'
import ApartmentCard from '../components/ApartmentCard'
import { apartments } from '../data/apartments'

const priceRanges = [
  { label: 'Any Price', min: 0, max: Infinity },
  { label: 'Under ₦50k', min: 0, max: 50000 },
  { label: '₦50k – ₦80k', min: 50000, max: 80000 },
  { label: '₦80k – ₦120k', min: 80000, max: 120000 },
  { label: 'Above ₦120k', min: 120000, max: Infinity },
]

export default function Apartments() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [stayType, setStayType] = useState(searchParams.get('type') || 'all')
  const [bedrooms, setBedrooms] = useState('all')
  const [priceRange, setPriceRange] = useState(0)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    const pr = priceRanges[priceRange]
    return apartments.filter((apt) => {
      if (stayType !== 'all' && apt.type !== stayType && apt.type !== 'both') return false
      if (bedrooms !== 'all' && apt.bedrooms !== Number(bedrooms)) return false
      if (apt.price < pr.min || apt.price > pr.max) return false
      return true
    })
  }, [stayType, bedrooms, priceRange])

  const clearFilters = () => {
    setStayType('all')
    setBedrooms('all')
    setPriceRange(0)
  }

  const hasFilters = stayType !== 'all' || bedrooms !== 'all' || priceRange !== 0

  return (
    <div className="pt-20 min-h-screen bg-cream">
      {/* Page header */}
      <div className="bg-charcoal-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-body text-sm font-medium text-orange mb-3 tracking-widest uppercase">
              Our Properties
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
              Find your Lagos apartment
            </h1>
            <p className="mt-3 font-body text-white/60 text-base">
              {apartments.length} premium serviced apartments across Lagos
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="bg-white border-b border-gray-100 sticky top-20 z-30 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Stay type */}
            <div className="flex bg-cream rounded-xl p-1 gap-1">
              {[
                { value: 'all', label: 'All Stays' },
                { value: 'short', label: 'Short Stay' },
                { value: 'long', label: 'Long Stay' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setStayType(opt.value)}
                  className={`font-body text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 ${
                    stayType === opt.value
                      ? 'bg-orange text-white shadow-sm'
                      : 'text-charcoal-light hover:text-charcoal'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Bedrooms */}
            <select
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="font-body text-sm text-charcoal bg-cream border border-gray-200 px-4 py-2.5 rounded-xl focus:border-orange focus:outline-none cursor-pointer"
            >
              <option value="all">Any Bedrooms</option>
              <option value="1">1 Bedroom</option>
              <option value="2">2 Bedrooms</option>
              <option value="3">3 Bedrooms</option>
            </select>

            {/* Price range */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="font-body text-sm text-charcoal bg-cream border border-gray-200 px-4 py-2.5 rounded-xl focus:border-orange focus:outline-none cursor-pointer"
            >
              {priceRanges.map((pr, i) => (
                <option key={pr.label} value={i}>
                  {pr.label}
                </option>
              ))}
            </select>

            {/* Clear filters */}
            {hasFilters && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={clearFilters}
                className="flex items-center gap-1.5 font-body text-sm text-charcoal-light hover:text-charcoal border border-gray-200 px-4 py-2.5 rounded-xl transition-colors"
              >
                <X size={14} weight="bold" />
                Clear filters
              </motion.button>
            )}

            <span className="ml-auto font-body text-sm text-charcoal-light">
              <span className="font-semibold text-charcoal">{filtered.length}</span> properties found
            </span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-24"
            >
              <div className="w-20 h-20 bg-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MagnifyingGlass size={36} className="text-orange" weight="light" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-charcoal mb-3">
                No apartments found
              </h3>
              <p className="font-body text-charcoal-light mb-6">
                Try adjusting your filters to see more options.
              </p>
              <button
                onClick={clearFilters}
                className="bg-orange text-white font-body font-medium px-6 py-3 rounded-full transition-spring hover:bg-orange-dark"
              >
                Clear all filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((apt, i) => (
                <ApartmentCard key={apt.id} apt={apt} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
