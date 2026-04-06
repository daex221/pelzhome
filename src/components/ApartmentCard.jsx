'use client'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Bed, Star, ArrowRight, Users } from '@phosphor-icons/react'

export default function ApartmentCard({ apt, featured = false, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-400 ease-spring flex flex-col spotlight-card ${
        featured ? 'md:flex-row' : ''
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden ${
          featured ? 'md:w-1/2 h-56 md:h-auto' : 'h-56'
        }`}
      >
        {apt.images[0] ? (
          <img
            src={apt.images[0]}
            alt={apt.name}
            className="w-full h-full object-cover kenburns"
            loading="lazy"
          />
        ) : apt.video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover kenburns"
          >
            <source src={apt.video} type="video/mp4" />
          </video>
        ) : null}
        {/* Tag */}
        {apt.tag && (
          <div className="absolute top-4 left-4">
            <span className="bg-orange text-white font-body font-medium text-xs px-3 py-1.5 rounded-full">
              {apt.tag}
            </span>
          </div>
        )}
        {/* Stay type badge */}
        <div className="absolute top-4 right-4">
          <span
            className={`font-body font-medium text-xs px-3 py-1.5 rounded-full backdrop-blur-sm ${
              apt.type === 'both'
                ? 'bg-white/90 text-orange'
                : apt.type === 'short'
                ? 'bg-white/90 text-orange'
                : 'bg-charcoal/70 text-white'
            }`}
          >
            {apt.type === 'both' ? 'Short & Long Stay' : apt.type === 'short' ? 'Short Stay' : 'Long Stay'}
          </span>
        </div>
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className={`p-5 flex flex-col flex-1 ${featured ? 'md:p-8 md:justify-center' : ''}`}>
        {/* Location */}
        <div className="flex items-center gap-1.5 mb-2">
          <MapPin weight="fill" size={14} className="text-orange shrink-0" />
          <span className="font-body text-xs text-charcoal-light font-medium">{apt.location}</span>
        </div>

        {/* Name */}
        <h3 className={`font-display font-semibold text-charcoal leading-tight mb-3 ${featured ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
          {apt.name}
        </h3>

        {/* Description (featured only) */}
        {featured && (
          <p className="font-body text-sm text-charcoal-light leading-relaxed mb-4 max-w-[52ch]">
            {apt.description}
          </p>
        )}

        {/* Stats row */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-charcoal-light">
            <Bed weight="fill" size={14} className="text-orange/70" />
            <span className="font-body text-xs">{apt.bedrooms} bed{apt.bedrooms !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-1.5 text-charcoal-light">
            <Users weight="fill" size={14} className="text-orange/70" />
            <span className="font-body text-xs">Up to {apt.guests} guests</span>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <Star weight="fill" size={13} className="text-orange" />
            <span className="font-body text-xs font-semibold text-charcoal">{apt.rating}</span>
            <span className="font-body text-xs text-charcoal-light">({apt.reviews})</span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100 mb-4" />

        {/* Price + CTA */}
        <div className="flex items-end justify-between mt-auto">
          <div>
            <span className="font-body text-xl font-bold text-charcoal">
              ₦{apt.price.toLocaleString()}
            </span>
            <span className="font-body text-xs text-charcoal-light ml-1">/ night</span>
          </div>
          <Link
            to={`/apartments/${apt.id}`}
            className="flex items-center gap-1.5 bg-orange text-white font-body font-medium text-sm px-4 py-2.5 rounded-full transition-spring hover:bg-orange-dark hover:shadow-orange active:scale-[0.97]"
          >
            View Details
            <ArrowRight weight="bold" size={13} />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
