import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Car, Anchor, CheckCircle, ArrowRight, Phone } from '@phosphor-icons/react'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}

const carFeatures = [
  'Executive sedans & SUVs',
  'Airport pick-up & drop-off',
  'Chauffeur-driven or self-drive',
  'Hourly, daily & weekly rates',
  'Available 24/7',
  'Fully insured vehicles',
]

const boatFeatures = [
  'Private boat charters on Lagos Lagoon',
  'Sunset & leisure cruises',
  'Airport transfers via water taxi',
  'Island hopping (Tarkwa Bay, Ilashe)',
  'Corporate & group bookings',
  'Licensed captains & life jackets provided',
]

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-charcoal-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="font-body text-sm font-semibold text-orange tracking-widest uppercase mb-4">
              PelzHome Services
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-display text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
              Move through Lagos<br />in style.
            </motion.h1>
            <motion.p variants={fadeUp} className="font-body text-lg text-white/60 max-w-2xl mx-auto">
              From chauffeur-driven executive cars to private boat charters across the Lagos Lagoon — we make every journey as premium as your stay.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Car Hire */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden h-[480px] shadow-card-hover"
            >
              <img
                src="/executive-sedan.jpg"
                alt="Executive sedan car hire"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="bg-orange text-white font-body font-medium text-sm px-4 py-2 rounded-full">
                  Available Now
                </span>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange/10 rounded-2xl flex items-center justify-center">
                  <Car weight="fill" size={24} className="text-orange" />
                </div>
                <span className="font-body text-sm font-semibold text-orange tracking-widest uppercase">Car Hire</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold text-charcoal tracking-tight mb-5">
                Executive Car Hire
              </motion.h2>
              <motion.p variants={fadeUp} className="font-body text-charcoal-light text-lg leading-relaxed mb-8">
                Arrive anywhere in Lagos the way you deserve. Our fleet of executive sedans and SUVs comes with professional chauffeurs who know the city inside out — saving you time, stress, and traffic.
              </motion.p>
              <motion.ul variants={stagger} className="space-y-3 mb-10">
                {carFeatures.map((f) => (
                  <motion.li key={f} variants={fadeUp} className="flex items-center gap-3">
                    <CheckCircle weight="fill" size={18} className="text-orange shrink-0" />
                    <span className="font-body text-charcoal text-sm">{f}</span>
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div variants={fadeUp}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-orange text-white font-body font-semibold px-7 py-3.5 rounded-full transition-spring hover:bg-orange-dark hover:shadow-orange active:scale-[0.98]"
                >
                  Book a Car
                  <ArrowRight weight="bold" size={16} />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Boat Hire */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
              className="order-2 lg:order-1"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center">
                  <Anchor weight="fill" size={24} className="text-sky-600" />
                </div>
                <span className="font-body text-sm font-semibold text-sky-600 tracking-widest uppercase">Boat Hire</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold text-charcoal tracking-tight mb-5">
                Private Boat Charters
              </motion.h2>
              <motion.p variants={fadeUp} className="font-body text-charcoal-light text-lg leading-relaxed mb-8">
                Experience Lagos the way few visitors ever do — from the water. Our private boat charters take you across the Lagos Lagoon in comfort, from sunset leisure cruises to island escapes and corporate events.
              </motion.p>
              <motion.ul variants={stagger} className="space-y-3 mb-10">
                {boatFeatures.map((f) => (
                  <motion.li key={f} variants={fadeUp} className="flex items-center gap-3">
                    <CheckCircle weight="fill" size={18} className="text-sky-500 shrink-0" />
                    <span className="font-body text-charcoal text-sm">{f}</span>
                  </motion.li>
                ))}
              </motion.ul>
              <motion.div variants={fadeUp}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-sky-600 text-white font-body font-semibold px-7 py-3.5 rounded-full transition-spring hover:bg-sky-700 active:scale-[0.98]"
                >
                  Book a Charter
                  <ArrowRight weight="bold" size={16} />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden h-[480px] shadow-card-hover order-1 lg:order-2"
            >
              <img
                src="https://picsum.photos/seed/lagos-lagoon-boat/900/700"
                alt="Private boat charter on Lagos Lagoon"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="bg-sky-600 text-white font-body font-medium text-sm px-4 py-2 rounded-full">
                  Lagos Lagoon
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-orange">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              Ready to get moving?
            </motion.h2>
            <motion.p variants={fadeUp} className="font-body text-white/80 text-lg mb-8">
              Contact us to arrange a car, book a boat, or bundle services with your apartment stay.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white text-orange font-body font-semibold px-8 py-4 rounded-full transition-spring hover:bg-orange-dark hover:text-white active:scale-[0.98]"
              >
                <Phone weight="fill" size={16} />
                Contact Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
