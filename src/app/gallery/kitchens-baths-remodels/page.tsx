"use client";

import { Metadata } from 'next';
import ImageGallery, { GalleryImage } from '@/components/gallery/ImageGallery';
import { BlurFade } from '@/components/ui/blur-fade';
import { AnimatedSection } from '@/components/ui/animated-section';
import { motion } from 'framer-motion';

// Gallery images - these would ideally come from a CMS or API
const galleryImages: GalleryImage[] = [
  // Kitchens
  { src: '/images/gallery1/kitchen-01.jpg', alt: 'Modern gray shaker kitchen with stainless appliances', category: 'Kitchens' },
  { src: '/images/gallery1/kitchen-02.jpg', alt: 'Two-tone kitchen with cherry and white cabinets', category: 'Kitchens' },
  { src: '/images/gallery1/kitchen-03.jpg', alt: 'Contemporary white kitchen with marble countertops', category: 'Kitchens' },
  { src: '/images/gallery1/kitchen-04.jpg', alt: 'Transitional kitchen with custom island', category: 'Kitchens' },
  { src: '/images/gallery1/kitchen-05.jpg', alt: 'Farmhouse style kitchen renovation', category: 'Kitchens' },
  { src: '/images/gallery1/kitchen-06.jpg', alt: 'Luxury gourmet kitchen with professional range', category: 'Kitchens' },
  { src: '/images/gallery1/kitchen-07.jpg', alt: 'Cherry cabinet kitchen with island and Wolf range', category: 'Kitchens' },
  { src: '/images/gallery1/kitchen-08.jpg', alt: 'Gourmet kitchen with custom cherry cabinetry', category: 'Kitchens' },

  // Bathrooms
  { src: '/images/gallery1/bathroom-01.jpg', alt: 'Spa-like master bathroom with walk-in shower', category: 'Bathrooms' },
  { src: '/images/gallery1/bathroom-02.jpg', alt: 'Modern bathroom with frameless glass enclosure', category: 'Bathrooms' },
  { src: '/images/gallery1/bathroom-03.jpg', alt: 'Luxury bathroom with freestanding tub', category: 'Bathrooms' },
  { src: '/images/gallery1/bathroom-04.jpg', alt: 'Contemporary bathroom renovation', category: 'Bathrooms' },
  { src: '/images/gallery1/bathroom-05.jpg', alt: 'Custom tile shower with built-in bench', category: 'Bathrooms' },
  { src: '/images/gallery1/bathroom-06.jpg', alt: 'Modern shower with black fixtures and tile', category: 'Bathrooms' },
  { src: '/images/gallery1/bathroom-07.jpg', alt: 'Master bath with oak vanity and freestanding tub', category: 'Bathrooms' },

  // Full Remodels
  { src: '/images/gallery1/remodel-01.jpg', alt: 'Whole home renovation project', category: 'Full Remodels' },
  { src: '/images/gallery1/remodel-02.jpg', alt: 'Open concept living space transformation', category: 'Full Remodels' },
  { src: '/images/gallery1/remodel-03.jpg', alt: 'Home addition and renovation', category: 'Full Remodels' },
];

const categories = ['Kitchens', 'Bathrooms', 'Full Remodels'];

export default function KitchensBathsRemodelsGallery() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Page Header - Enhanced with premium styling */}
      <section className="bg-gradient-to-b from-[#1a1a1a] to-[#2C2C2C] py-24 lg:py-32 relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Decorative gold accent bar */}
          <BlurFade delay={0.1}>
            <div className="w-24 h-1 bg-[#C4A574] mx-auto mb-10" />
          </BlurFade>

          <BlurFade delay={0.2}>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Kitchens, Baths & Remodels
            </h1>
          </BlurFade>

          <BlurFade delay={0.4}>
            <p className="text-lg sm:text-xl text-gray-300/90 max-w-3xl mx-auto leading-relaxed font-light">
              Love where you live? Stay put, but create the dream home you&apos;ve always wished for. Homeowners benefit financially from remodeling their kitchen and bathrooms, increasing their equity in the property and upgrading their quality of life. Whether you&apos;re looking for a gourmet kitchen or a spa-like bathroom retreat, we have the solutions to guide your path.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* Gallery Section - Wrapped in AnimatedSection */}
      <AnimatedSection
        as="section"
        className="py-20 lg:py-24"
        animation="fade"
        delay={0.2}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ImageGallery images={galleryImages} categories={categories} />
        </div>
      </AnimatedSection>

      {/* CTA Section - Enhanced with premium styling and animations */}
      <section className="py-24 lg:py-32 bg-gradient-to-b from-white to-[#F8F8F8] relative overflow-hidden">
        {/* Subtle background accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-px bg-gradient-to-r from-transparent via-[#C4A574]/30 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurFade delay={0.1} inView>
            <div className="w-20 h-1 bg-[#C4A574] mx-auto mb-10" />
          </BlurFade>

          <BlurFade delay={0.2} inView>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C2C2C] mb-6 tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Ready to Transform Your Space?
            </h2>
          </BlurFade>

          <BlurFade delay={0.4} inView>
            <p className="text-lg sm:text-xl text-[#666] mb-10 max-w-2xl mx-auto leading-relaxed">
              Let&apos;s discuss your kitchen or bathroom remodeling project and turn your vision into reality.
            </p>
          </BlurFade>

          <BlurFade delay={0.6} inView>
            <motion.a
              href="tel:+1234567890"
              className="btn-primary text-lg px-10 py-5 inline-flex items-center gap-3 rounded-lg font-semibold"
              whileHover={{ scale: 1.03, boxShadow: "0 20px 40px -10px rgba(196, 165, 116, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Get a Free Estimate
            </motion.a>
          </BlurFade>
        </div>
      </section>
    </div>
  );
}
