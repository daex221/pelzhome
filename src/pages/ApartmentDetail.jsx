'use client'
import { useState, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin,
  Star,
  Bed,
  Users,
  CalendarBlank,
  ArrowLeft,
  WifiHigh,
  Wind,
  Lightning,
  CookingPot,
  Television,
  Car,
  WashingMachine,
  Lock,
  CheckCircle,
  ArrowRight,
  Warning,
  WhatsappLogo,
} from '@phosphor-icons/react'
import { apartments } from '../data/apartments'

const iconMap = {
  WifiHigh,
  AirConditioner: Wind,
  Lightning,
  CookingPot,
  Television,
  Car,
  WashingMachine,
  Lock,
}

export default function ApartmentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const apt = apartments.find((a) => a.id === Number(id))

  const [activeImage, setActiveImage] = useState(0)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0
    const diff = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
    return Math.max(0, diff)
  }, [checkIn, checkOut])

  const total = nights * (apt?.price ?? 0)
  const cautionFee = apt?.cautionFee ?? 0

  if (!apt) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl font-semibold text-charcoal mb-4">Apartment not found</h2>
          <Link to="/apartments" className="text-orange font-body font-medium hover:underline">
            Back to listings
          </Link>
        </div>
      </div>
    )
  }

  const handleReserve = () => {
    const msg = `Hi PelzHome! I'd like to book *${apt.name}* (${apt.location})\n\nCheck-in: ${checkIn || 'TBD'}\nCheck-out: ${checkOut || 'TBD'}\nGuests: ${guests}\n\nTotal: ₦${(total + cautionFee).toLocaleString()}\n\nPlease confirm availability.`
    const url = `https://wa.me/2347069097775?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank')
  }

  return (
    <div className="pt-20 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 font-body text-sm text-charcoal-light hover:text-charcoal transition-colors mb-8 group"
          >
            <ArrowLeft size={16} weight="bold" className="transition-transform group-hover:-translate-x-1" />
            Back to apartments
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* ── LEFT (2/3) ── */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Hero — video or image */}
              <div className="rounded-2xl overflow-hidden h-72 md:h-96 bg-gray-100 mb-3">
                {apt.video && apt.images.length === 0 ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={apt.video} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    key={activeImage}
                    src={apt.images[activeImage]}
                    alt={`${apt.name} view ${activeImage + 1}`}
                    className="w-full h-full object-cover kenburns"
                  />
                )}
              </div>

              {/* Thumbnails (only for photo listings) */}
              {apt.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {apt.images.slice(1, 5).map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i + 1)}
                      className={`rounded-xl overflow-hidden h-20 transition-all duration-200 ${
                        activeImage === i + 1
                          ? 'ring-2 ring-orange'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Header info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`font-body text-xs font-medium px-3 py-1 rounded-full ${
                        apt.type === 'long'
                          ? 'bg-charcoal/10 text-charcoal'
                          : 'bg-orange/10 text-orange'
                      }`}
                    >
                      {apt.type === 'both' ? 'Short & Long Stay' : apt.type === 'short' ? 'Short Stay' : 'Long Stay'}
                    </span>
                    {apt.tag && (
                      <span className="bg-orange text-white font-body text-xs font-medium px-3 py-1 rounded-full">
                        {apt.tag}
                      </span>
                    )}
                  </div>
                  <h1 className="font-display text-3xl md:text-4xl font-bold text-charcoal tracking-tight">
                    {apt.name}
                  </h1>
                  <div className="flex items-center gap-1.5 mt-2">
                    <MapPin weight="fill" size={15} className="text-orange" />
                    <span className="font-body text-sm text-charcoal-light">{apt.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-cream rounded-xl px-4 py-3">
                  <Star weight="fill" size={18} className="text-orange" />
                  <span className="font-display font-bold text-lg text-charcoal">{apt.rating}</span>
                  <span className="font-body text-sm text-charcoal-light">({apt.reviews} reviews)</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-5 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <Bed weight="fill" size={16} className="text-orange" />
                  <span className="font-body text-sm text-charcoal">
                    {apt.bedrooms} Bedroom{apt.bedrooms !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users weight="fill" size={16} className="text-orange" />
                  <span className="font-body text-sm text-charcoal">
                    Up to {apt.guests} Guests
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="py-6 border-b border-gray-200">
                <h2 className="font-display text-xl font-semibold text-charcoal mb-3">About this apartment</h2>
                <p className="font-body text-sm text-charcoal-light leading-relaxed">{apt.longDescription}</p>
              </div>

              {/* Amenities */}
              <div className="py-6 border-b border-gray-200">
                <h2 className="font-display text-xl font-semibold text-charcoal mb-5">What's included</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {apt.amenities.map((am) => {
                    const Icon = iconMap[am.icon] || CheckCircle
                    return (
                      <div
                        key={am.label}
                        className="flex items-center gap-3 bg-cream rounded-xl px-4 py-3"
                      >
                        <Icon weight="fill" size={18} className="text-orange shrink-0" />
                        <span className="font-body text-sm text-charcoal">{am.label}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* House Rules */}
              <div className="py-6 border-b border-gray-200">
                <h2 className="font-display text-xl font-semibold text-charcoal mb-5">House Rules</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {apt.houseRules.map((rule) => (
                    <div key={rule} className="flex items-start gap-3">
                      <Warning weight="fill" size={16} className="text-orange mt-0.5 shrink-0" />
                      <span className="font-body text-sm text-charcoal-light">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="py-6">
                <h2 className="font-display text-xl font-semibold text-charcoal mb-4">Location</h2>
                <div className="bg-gray-100 rounded-2xl overflow-hidden h-64 flex items-center justify-center relative">
                  <img
                    src="https://picsum.photos/seed/map-lagos/900/400"
                    alt="Map placeholder"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                  />
                  <div className="relative z-10 text-center bg-white/90 backdrop-blur-sm rounded-xl px-6 py-4 shadow-card">
                    <MapPin weight="fill" size={28} className="text-orange mx-auto mb-2" />
                    <p className="font-body font-semibold text-sm text-charcoal">{apt.mapEmbed}</p>
                    <p className="font-body text-xs text-charcoal-light mt-1">Lagos, Nigeria</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT SIDEBAR (1/3) ── */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl shadow-card p-6 sticky top-28"
            >
              {/* Price */}
              <div className="flex items-end gap-1 mb-6 pb-5 border-b border-gray-100">
                <span className="font-display text-3xl font-bold text-charcoal">
                  ₦{apt.price.toLocaleString()}
                </span>
                <span className="font-body text-sm text-charcoal-light pb-1">/ night</span>
              </div>

              {/* Form */}
              <div className="space-y-4 mb-5">
                <div>
                  <label className="font-body text-xs font-semibold text-charcoal-light uppercase tracking-wider block mb-1.5">
                    Check-in
                  </label>
                  <div className="relative">
                    <CalendarBlank
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-orange pointer-events-none"
                    />
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-9 pr-3 py-3 bg-cream rounded-xl font-body text-sm text-charcoal border border-transparent focus:border-orange focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-body text-xs font-semibold text-charcoal-light uppercase tracking-wider block mb-1.5">
                    Check-out
                  </label>
                  <div className="relative">
                    <CalendarBlank
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-orange pointer-events-none"
                    />
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      min={checkIn || new Date().toISOString().split('T')[0]}
                      className="w-full pl-9 pr-3 py-3 bg-cream rounded-xl font-body text-sm text-charcoal border border-transparent focus:border-orange focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-body text-xs font-semibold text-charcoal-light uppercase tracking-wider block mb-1.5">
                    Guests
                  </label>
                  <div className="relative">
                    <Users
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-orange pointer-events-none"
                    />
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full pl-9 pr-3 py-3 bg-cream rounded-xl font-body text-sm text-charcoal border border-transparent focus:border-orange focus:outline-none transition-colors appearance-none cursor-pointer"
                    >
                      {[...Array(apt.guests)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Price breakdown */}
              {nights > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="border-t border-gray-100 pt-4 mb-4 space-y-2.5"
                >
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-charcoal-light">
                      ₦{apt.price.toLocaleString()} × {nights} night{nights !== 1 ? 's' : ''}
                    </span>
                    <span className="font-body text-sm text-charcoal">₦{total.toLocaleString()}</span>
                  </div>
                  {cautionFee > 0 && (
                    <div className="flex justify-between">
                      <span className="font-body text-sm text-charcoal-light">Caution fee (refundable)</span>
                      <span className="font-body text-sm text-charcoal">₦{cautionFee.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2.5 border-t border-gray-100">
                    <span className="font-body font-semibold text-sm text-charcoal">Total</span>
                    <span className="font-body font-bold text-base text-charcoal">
                      ₦{(total + cautionFee).toLocaleString()}
                    </span>
                  </div>
                </motion.div>
              )}

              {/* CTA */}
              <button
                onClick={handleReserve}
                className="w-full flex items-center justify-center gap-2 bg-orange text-white font-body font-semibold py-4 rounded-xl transition-spring hover:bg-orange-dark hover:shadow-orange active:scale-[0.98] mb-3"
              >
                Reserve Now
                <ArrowRight weight="bold" size={16} />
              </button>

              <a
                href={`https://wa.me/2347069097775?text=${encodeURIComponent(`Hi! I'm interested in ${apt.name} in ${apt.location}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white font-body font-medium py-3.5 rounded-xl transition-spring hover:bg-[#1fbd5b] active:scale-[0.98]"
              >
                <WhatsappLogo weight="fill" size={18} />
                Chat on WhatsApp
              </a>

              <p className="font-body text-xs text-center text-charcoal-light mt-3">
                No charge until confirmed. Free cancellation within 24 hrs.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
