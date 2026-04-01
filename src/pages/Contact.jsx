'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Phone,
  Envelope,
  MapPin,
  WhatsappLogo,
  InstagramLogo,
  PaperPlaneTilt,
  CheckCircle,
  WarningCircle,
} from '@phosphor-icons/react'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Please enter a valid email.'
    if (!form.message.trim()) e.message = 'Please add a message.'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setSending(true)
    // Simulate send
    setTimeout(() => {
      setSending(false)
      setSent(true)
    }, 1200)
  }

  const handleChange = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }))
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }))
  }

  const contactInfo = [
    {
      icon: Phone,
      label: 'Call / WhatsApp',
      value: '+234 800 000 0000',
      href: 'tel:+2348000000000',
    },
    {
      icon: Envelope,
      label: 'Email',
      value: 'hello@pelzhome.com',
      href: 'mailto:hello@pelzhome.com',
    },
    {
      icon: MapPin,
      label: 'Office',
      value: '14 Admiralty Way, Lekki Phase 1, Lagos, Nigeria',
      href: null,
    },
  ]

  return (
    <div className="pt-20 min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-charcoal-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-body text-sm font-medium text-orange mb-3 tracking-widest uppercase">
              Reach Us
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
              We'd love to hear from you
            </h1>
            <p className="mt-3 font-body text-white/60 text-base max-w-xl">
              Whether you're booking a one-night escape or a three-month relocation, our team is ready to help.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* ── FORM (3/5) ── */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl shadow-card p-8"
            >
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <CheckCircle weight="fill" size={40} className="text-orange" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-charcoal mb-3">
                    Message received!
                  </h3>
                  <p className="font-body text-charcoal-light mb-6">
                    We'll get back to you within 2 hours during business hours.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', message: '' }) }}
                    className="font-body text-sm font-medium text-orange hover:text-orange-dark transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 className="font-display text-2xl font-semibold text-charcoal mb-6">
                    Send us a message
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    {/* Name */}
                    <div>
                      <label className="font-body text-xs font-semibold text-charcoal-light uppercase tracking-wider block mb-1.5">
                        Full Name <span className="text-orange">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Adaeze Okonkwo"
                        className={`w-full px-4 py-3 bg-cream rounded-xl font-body text-sm text-charcoal placeholder:text-gray-400 border transition-colors focus:outline-none ${
                          errors.name ? 'border-red-400 bg-red-50/30' : 'border-transparent focus:border-orange'
                        }`}
                      />
                      {errors.name && (
                        <p className="flex items-center gap-1 font-body text-xs text-red-500 mt-1.5">
                          <WarningCircle size={13} />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="font-body text-xs font-semibold text-charcoal-light uppercase tracking-wider block mb-1.5">
                        Email <span className="text-orange">*</span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="adaeze@company.com"
                        className={`w-full px-4 py-3 bg-cream rounded-xl font-body text-sm text-charcoal placeholder:text-gray-400 border transition-colors focus:outline-none ${
                          errors.email ? 'border-red-400 bg-red-50/30' : 'border-transparent focus:border-orange'
                        }`}
                      />
                      {errors.email && (
                        <p className="flex items-center gap-1 font-body text-xs text-red-500 mt-1.5">
                          <WarningCircle size={13} />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="mb-5">
                    <label className="font-body text-xs font-semibold text-charcoal-light uppercase tracking-wider block mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+234 813 000 0000"
                      className="w-full px-4 py-3 bg-cream rounded-xl font-body text-sm text-charcoal placeholder:text-gray-400 border border-transparent focus:border-orange focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label className="font-body text-xs font-semibold text-charcoal-light uppercase tracking-wider block mb-1.5">
                      Message <span className="text-orange">*</span>
                    </label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us about your stay — dates, location preference, number of guests..."
                      className={`w-full px-4 py-3 bg-cream rounded-xl font-body text-sm text-charcoal placeholder:text-gray-400 border transition-colors focus:outline-none resize-none ${
                        errors.message ? 'border-red-400 bg-red-50/30' : 'border-transparent focus:border-orange'
                      }`}
                    />
                    {errors.message && (
                      <p className="flex items-center gap-1 font-body text-xs text-red-500 mt-1.5">
                        <WarningCircle size={13} />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-2 bg-orange text-white font-body font-semibold py-4 rounded-xl transition-spring hover:bg-orange-dark hover:shadow-orange active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <PaperPlaneTilt weight="fill" size={18} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>

          {/* ── INFO (2/5) ── */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="space-y-5"
            >
              {/* WhatsApp CTA */}
              <motion.a
                variants={fadeUp}
                href="https://wa.me/2348000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-[#25D366] rounded-2xl p-5 group transition-spring hover:bg-[#1fbd5b] hover:shadow-[0_8px_24px_-6px_rgba(37,211,102,0.4)]"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <WhatsappLogo weight="fill" size={26} className="text-white" />
                </div>
                <div>
                  <p className="font-body font-semibold text-white">Chat on WhatsApp</p>
                  <p className="font-body text-sm text-white/80 mt-0.5">
                    Fastest response — typically under 30 mins
                  </p>
                </div>
              </motion.a>

              {/* Contact info cards */}
              {contactInfo.map((info, i) => {
                const Icon = info.icon
                return (
                  <motion.div key={info.label} variants={fadeUp}>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-spring group"
                      >
                        <div className="w-10 h-10 bg-orange/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-orange transition-spring">
                          <Icon weight="fill" size={18} className="text-orange group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <p className="font-body text-xs text-charcoal-light mb-0.5">{info.label}</p>
                          <p className="font-body font-medium text-sm text-charcoal group-hover:text-orange transition-colors">
                            {info.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-card">
                        <div className="w-10 h-10 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                          <Icon weight="fill" size={18} className="text-orange" />
                        </div>
                        <div>
                          <p className="font-body text-xs text-charcoal-light mb-0.5">{info.label}</p>
                          <p className="font-body font-medium text-sm text-charcoal leading-relaxed">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )
              })}

              {/* Social */}
              <motion.div variants={fadeUp} className="bg-white rounded-2xl p-5 shadow-card">
                <p className="font-body text-xs text-charcoal-light mb-3">Follow us</p>
                <a
                  href="https://instagram.com/pelzhome"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 bg-pink-50 rounded-xl flex items-center justify-center">
                    <InstagramLogo weight="fill" size={18} className="text-pink-500" />
                  </div>
                  <div>
                    <p className="font-body font-medium text-sm text-charcoal group-hover:text-orange transition-colors">
                      @pelzhome
                    </p>
                    <p className="font-body text-xs text-charcoal-light">Latest apartments & offers</p>
                  </div>
                </a>
              </motion.div>
            </motion.div>

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-gray-100 rounded-2xl overflow-hidden h-52 relative"
            >
              <img
                src="https://picsum.photos/seed/map-office/700/350"
                alt="Office location map"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl px-5 py-3 shadow-card text-center">
                  <MapPin weight="fill" size={22} className="text-orange mx-auto mb-1" />
                  <p className="font-body font-semibold text-xs text-charcoal">Lekki Phase 1, Lagos</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
