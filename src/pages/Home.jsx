'use client'
import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Armchair,
  WifiHigh,
  ShieldCheck,
  Airplane,
  Star,
  ArrowRight,
  CalendarBlank,
  Users,
  MagnifyingGlass,
  CheckCircle,
} from '@phosphor-icons/react'
import ApartmentCard from '../components/ApartmentCard'
import { apartments, testimonials } from '../data/apartments'

const features = [
  {
    icon: Armchair,
    title: 'Fully Furnished',
    desc: 'Move in with nothing but your suitcase. Every apartment styled and equipped to a premium standard.',
    color: 'bg-orange/10',
    iconColor: 'text-orange',
  },
  {
    icon: WifiHigh,
    title: 'Fibre WiFi',
    desc: 'Dedicated high-speed internet in every property. Video calls, streaming, and remote work without interruption.',
    color: 'bg-sky-50',
    iconColor: 'text-sky-600',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Security',
    desc: 'Round-the-clock manned security, CCTV coverage, and secure access at every PelzHome property.',
    color: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    icon: Airplane,
    title: 'Airport Pickup',
    desc: 'Land and relax. We arrange private airport transfers to your apartment upon request.',
    color: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
]

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Home() {
  const navigate = useNavigate()
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (checkIn) params.set('checkin', checkIn)
    if (checkOut) params.set('checkout', checkOut)
    if (guests) params.set('guests', guests)
    navigate(`/apartments?${params.toString()}`)
  }

  const featured = apartments.slice(0, 4)

  return (
    <div>
      {/* ── HERO ────────────────────────────────── */}
      <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
        {/* Background video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/pelzhome.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-dark/92 via-charcoal-dark/70 to-charcoal/20" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-2 mb-6">
                <span className="bg-orange/20 text-orange font-body font-medium text-xs px-3.5 py-1.5 rounded-full border border-orange/20">
                  Lagos's #1 Serviced Apartments
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight text-balance [text-shadow:0_2px_20px_rgba(0,0,0,0.9),0_1px_4px_rgba(0,0,0,0.8)]"
              >
                Your Home in<br />
                <span className="text-orange">Lagos,</span><br />
                Your Rules.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 font-body text-lg text-white leading-relaxed max-w-[44ch] [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]"
              >
                Short stay or long stay — PelzHome delivers fully furnished, premium serviced apartments across Lagos's finest neighbourhoods.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-5 mt-8">
                {['No agency fees', 'Instant confirmation', 'All utilities included'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle weight="fill" size={16} className="text-orange" />
                    <span className="font-body text-sm text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">{item}</span>
                  </div>
                ))}
              </motion.div>

              {/* Booking widget */}
              <motion.form
                variants={fadeUp}
                onSubmit={handleSearch}
                className="mt-10 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full pl-9 pr-3 py-3 bg-cream rounded-xl font-body text-sm text-charcoal border border-transparent focus:border-orange focus:outline-none transition-colors appearance-none cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-4 w-full flex items-center justify-center gap-2 bg-orange text-white font-body font-semibold py-3.5 rounded-xl transition-spring hover:bg-orange-dark hover:shadow-orange active:scale-[0.98]"
                >
                  <MagnifyingGlass weight="bold" size={18} />
                  Search Availability
                </button>
              </motion.form>
            </motion.div>

            {/* Right – floating stat cards */}
            <div className="hidden lg:flex flex-col items-end gap-4 pt-10">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-2xl p-5 shadow-card w-56"
              >
                <p className="font-body text-xs text-charcoal-light mb-1">Properties</p>
                <p className="font-display text-4xl font-bold text-charcoal">24+</p>
                <p className="font-body text-xs text-charcoal-light mt-1">across Lagos</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-orange rounded-2xl p-5 shadow-orange w-56"
              >
                <p className="font-body text-xs text-white/70 mb-1">Guest Satisfaction</p>
                <div className="flex items-end gap-1">
                  <p className="font-display text-4xl font-bold text-white">4.9</p>
                  <div className="flex mb-1.5 ml-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} weight="fill" size={12} className="text-white/80" />
                    ))}
                  </div>
                </div>
                <p className="font-body text-xs text-white/70 mt-0.5">from 318 verified reviews</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="bg-charcoal rounded-2xl p-5 w-56"
              >
                <p className="font-body text-xs text-white/50 mb-1">Stays Completed</p>
                <p className="font-display text-4xl font-bold text-white">1,200+</p>
                <p className="font-body text-xs text-white/50 mt-1">since 2019</p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-10"
        >
          <span className="font-body text-xs text-white/40">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── WHY PELZHOME ────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14"
          >
            <p className="font-body text-sm font-semibold text-orange tracking-widest uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal tracking-tight text-balance max-w-xl">
              Designed for how Lagos actually lives
            </h2>
          </motion.div>

          {/* Asymmetric bento: 2-col left-heavy on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Left: 2 stacked */}
            <div className="flex flex-col gap-5">
              {features.slice(0, 2).map((f, i) => {
                const Icon = f.icon
                return (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-spring group"
                  >
                    <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center mb-5 transition-spring group-hover:scale-110`}>
                      <Icon weight="fill" size={24} className={f.iconColor} />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-charcoal mb-2">{f.title}</h3>
                    <p className="font-body text-sm text-charcoal-light leading-relaxed">{f.desc}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* Right: 1 tall + 1 normal */}
            <div className="flex flex-col gap-5">
              {/* Tall card with image */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-charcoal rounded-2xl overflow-hidden shadow-card group"
                style={{ minHeight: '220px' }}
              >
                <img
                  src="https://picsum.photos/seed/feature-sec/700/400"
                  alt="Security at PelzHome"
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500 ease-spring"
                />
                <div className="relative z-10 p-7">
                  <div className="w-12 h-12 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center mb-5 border border-white/10">
                    <ShieldCheck weight="fill" size={24} className="text-white" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-2">24/7 Security</h3>
                  <p className="font-body text-sm text-white/70 leading-relaxed max-w-[40ch]">
                    {features[2].desc}
                  </p>
                </div>
              </motion.div>

              {/* Airport pickup card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="bg-orange rounded-2xl p-7 shadow-orange group"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-5 transition-spring group-hover:scale-110">
                  <Airplane weight="fill" size={24} className="text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-2">Airport Pickup</h3>
                <p className="font-body text-sm text-white/80 leading-relaxed">{features[3].desc}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3D VIRTUAL TOUR ─────────────────────── */}
      <section className="bg-charcoal-dark">
        {/* Section heading */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block bg-orange/20 text-orange font-body font-medium text-xs px-4 py-1.5 rounded-full border border-orange/20 mb-4 tracking-widest uppercase">
              Virtual Tour
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              Step inside before you book
            </h2>
            <p className="font-body text-white/60 text-base max-w-lg mx-auto">
              Every PelzHome property is filmed in full 3D — explore the space, the light, and the details before you commit.
            </p>
          </motion.div>
        </div>

        {/* Two-panel video grid */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Video 1 */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden group h-[50vh] md:h-[70vh]"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover transition-transform duration-700 ease-spring group-hover:scale-105"
            >
              <source src="/pelz2.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="bg-orange text-white font-body font-medium text-xs px-3 py-1.5 rounded-full">
                Bedroom & Suite
              </span>
            </div>
          </motion.div>

          {/* Video 2 */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden group h-[50vh] md:h-[70vh]"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 ease-spring group-hover:scale-105"
            >
              <source src="/pelz3.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="bg-white/20 backdrop-blur-sm text-white font-body font-medium text-xs px-3 py-1.5 rounded-full border border-white/20">
                Living & Dining
              </span>
            </div>
          </motion.div>
        </div>

        {/* CTA row */}
        <div className="text-center py-12">
          <Link
            to="/apartments"
            className="inline-flex items-center gap-2 bg-orange text-white font-body font-semibold px-7 py-3.5 rounded-full transition-spring hover:bg-orange-dark hover:shadow-orange active:scale-[0.98]"
          >
            Browse All Apartments
            <ArrowRight weight="bold" size={16} />
          </Link>
        </div>
      </section>

      {/* ── FEATURED APARTMENTS ──────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-body text-sm font-semibold text-orange tracking-widest uppercase mb-3">
                Featured Properties
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
                Handpicked for you
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <Link
                to="/apartments"
                className="flex items-center gap-2 font-body font-semibold text-sm text-orange hover:text-orange-dark transition-colors group"
              >
                View all apartments
                <ArrowRight
                  weight="bold"
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>

          {/* Asymmetric grid: first card wide, others in 2-col */}
          <div className="space-y-5">
            {/* Featured hero card */}
            <ApartmentCard apt={featured[0]} featured={true} index={0} />

            {/* 3-across — but styled as unequal (2fr 1fr 1fr) via grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {featured.slice(1).map((apt, i) => (
                <ApartmentCard key={apt.id} apt={apt} index={i + 1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────── */}
      <section className="py-24 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12"
          >
            <p className="font-body text-sm font-semibold text-orange tracking-widest uppercase mb-3">
              Guest Stories
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
              What our guests say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-spring flex flex-col ${
                  i === 1 ? 'md:mt-8' : ''
                }`}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, s) => (
                    <Star key={s} weight="fill" size={16} className="text-orange" />
                  ))}
                </div>

                {/* Quote */}
                <p className="font-body text-sm text-charcoal leading-relaxed flex-1 mb-6">
                  "{t.text}"
                </p>

                {/* Stay tag */}
                <div className="bg-cream rounded-lg px-3 py-2 mb-5">
                  <p className="font-body text-xs text-charcoal-light">{t.stay}</p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-orange/20"
                  />
                  <div>
                    <p className="font-body font-semibold text-sm text-charcoal">{t.name}</p>
                    <p className="font-body text-xs text-charcoal-light">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
