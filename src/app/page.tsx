"use client";

import Image from 'next/image';
import Link from 'next/link';
import { BlurFade } from '@/components/ui/blur-fade';
import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Animated counter component for stats
function AnimatedCounter({ target, suffix = '', duration = 2000 }: { target: number | string; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isNumber = typeof target === 'number';

  useEffect(() => {
    if (!isInView || !isNumber) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * (target as number)));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target, duration, isNumber]);

  return (
    <span ref={ref}>
      {isNumber ? count : target}{suffix}
    </span>
  );
}

// Gallery card with hover lift effect
function GalleryCard({
  href,
  imageSrc,
  imageAlt,
  title,
  description,
  delay
}: {
  href: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <BlurFade delay={delay} inView>
      <Link href={href} className="group block">
        <motion.div
          className="relative overflow-hidden rounded-2xl shadow-lg bg-white"
          whileHover={{
            y: -12,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            transition: { duration: 0.3, ease: "easeOut" }
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="aspect-[4/3] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10 group-hover:from-black/70 transition-all duration-500" />
            <motion.div
              className="absolute inset-0"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
            <h3
              className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight drop-shadow-lg"
              style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
            >
              {title}
            </h3>
            <p className="text-white mb-5 text-base leading-relaxed drop-shadow-md">
              {description}
            </p>
            <span className="inline-flex items-center gap-2 text-[#C4A574] font-semibold text-sm uppercase tracking-wider group-hover:gap-4 transition-all duration-300">
              Explore Gallery
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </motion.div>
      </Link>
    </BlurFade>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero Section - Full viewport with stunning overlay */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with darker overlay for better contrast */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80 z-10" />
          <Image
            src="/images/hero-kitchen.jpg"
            alt="Custom kitchen remodel by Trump-Hollow Builders"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>

        {/* Hero Content with BlurFade animations */}
        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Decorative element */}
          <BlurFade delay={0.1}>
            <div className="w-24 h-1 bg-[#C4A574] mx-auto mb-8" />
          </BlurFade>

          <BlurFade delay={0.2}>
            <h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tight leading-[1.1]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Making Your Dreams
              <span className="block">a Reality</span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.4}>
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-200/90 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Full-service custom remodeling and architectural woodworking
            </p>
          </BlurFade>

          <BlurFade delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <motion.a
                href="tel:+1234567890"
                className="btn-primary text-lg px-10 py-5 inline-flex items-center justify-center gap-3 rounded-lg font-semibold"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Free Consultation
              </motion.a>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href="#our-work"
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/40 px-10 py-5 rounded-lg font-semibold transition-all inline-flex items-center justify-center gap-3 backdrop-blur-sm"
                >
                  View Our Work
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
              </motion.div>
            </div>
          </BlurFade>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg className="w-8 h-8 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Company Description Section with staggered animations */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <BlurFade delay={0.1} inView>
              <div className="w-20 h-1 bg-[#C4A574] mx-auto mb-10" />
            </BlurFade>

            <BlurFade delay={0.2} inView>
              <h2
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] mb-6 tracking-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Craftsmanship You Can Trust
              </h2>
            </BlurFade>

            <BlurFade delay={0.3} inView>
              <p className="text-xl text-[#666] max-w-2xl mx-auto">
                Where vision meets precision
              </p>
            </BlurFade>
          </div>

          {/* Description paragraphs with staggered fade */}
          <div className="space-y-8 text-lg sm:text-xl text-[#444] leading-relaxed max-w-4xl mx-auto">
            <BlurFade delay={0.4} inView>
              <p>
                Trump-Hollow Builders LLC is a full-service custom remodel contractor specializing in kitchens, baths, additions, and built-ins. We are a design/build firm uniquely qualified to deliver high-end finishes in custom cabinetry, wainscoting, stairways, coffered ceilings, heirloom furniture and architectural woodworking.
              </p>
            </BlurFade>

            <BlurFade delay={0.5} inView>
              <p>
                At Trump-Hollow Builders we enjoy the builder/client collaboration process. Our team has collectively over 100 years of experience. We will meet with you onsite to discuss your wants, needs, and dreams; craft a budget and provide creative options to enhance your largest investment.
              </p>
            </BlurFade>
          </div>

          {/* Stats Section with animated counters */}
          <div className="mt-20 pt-16 border-t border-gray-100">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12">
              <BlurFade delay={0.6} inView>
                <motion.div
                  className="text-center p-8 rounded-2xl bg-gradient-to-br from-[#FAFAFA] to-white"
                  whileHover={{ y: -4, boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)" }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-5xl sm:text-6xl font-bold text-[#C4A574] mb-3">
                    <AnimatedCounter target={100} suffix="+" />
                  </div>
                  <div className="text-[#666] font-medium text-lg">Years Combined Experience</div>
                </motion.div>
              </BlurFade>

              <BlurFade delay={0.7} inView>
                <motion.div
                  className="text-center p-8 rounded-2xl bg-gradient-to-br from-[#FAFAFA] to-white"
                  whileHover={{ y: -4, boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)" }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-5xl sm:text-6xl font-bold text-[#C4A574] mb-3">
                    Design
                  </div>
                  <div className="text-[#666] font-medium text-lg">Build Expertise</div>
                </motion.div>
              </BlurFade>

              <BlurFade delay={0.8} inView>
                <motion.div
                  className="text-center p-8 rounded-2xl bg-gradient-to-br from-[#FAFAFA] to-white"
                  whileHover={{ y: -4, boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)" }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-5xl sm:text-6xl font-bold text-[#C4A574] mb-3">
                    Custom
                  </div>
                  <div className="text-[#666] font-medium text-lg">High-End Finishes</div>
                </motion.div>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Navigation Cards with hover lift effects */}
      <section id="our-work" className="py-24 lg:py-32 bg-gradient-to-b from-[#F8F8F8] to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <BlurFade delay={0.1} inView>
              <div className="w-20 h-1 bg-[#C4A574] mx-auto mb-10" />
            </BlurFade>

            <BlurFade delay={0.2} inView>
              <h2
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] mb-6 tracking-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Explore Our Portfolio
              </h2>
            </BlurFade>

            <BlurFade delay={0.3} inView>
              <p className="text-xl text-[#666] max-w-2xl mx-auto">
                Browse our galleries to see the quality craftsmanship we bring to every project
              </p>
            </BlurFade>
          </div>

          {/* Gallery Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            <GalleryCard
              href="/gallery/kitchens-baths-remodels"
              imageSrc="/images/gallery1-preview.jpg"
              imageAlt="Kitchen and bathroom remodeling portfolio"
              title="Kitchens, Baths & Remodels"
              description="Gourmet kitchens, spa-like bathrooms, and full home transformations"
              delay={0.4}
            />

            <GalleryCard
              href="/gallery/built-ins-furniture-stairways"
              imageSrc="/images/gallery2-card.jpg"
              imageAlt="Custom built-ins, furniture, and stairways portfolio"
              title="Built-ins, Furniture & Stairways"
              description="Custom millwork, entertainment centers, and heirloom pieces"
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* CTA Section with fade animation */}
      <section className="py-24 lg:py-32 bg-[#2C2C2C] relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurFade delay={0.1} inView>
            <div className="w-20 h-1 bg-[#C4A574] mx-auto mb-10" />
          </BlurFade>

          <BlurFade delay={0.2} inView>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Ready to Start Your Project?
            </h2>
          </BlurFade>

          <BlurFade delay={0.4} inView>
            <p className="text-xl sm:text-2xl text-gray-300/90 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              Let&apos;s discuss your wants, needs, and dreams. We&apos;ll craft a budget and provide creative options to enhance your largest investment.
            </p>
          </BlurFade>

          <BlurFade delay={0.6} inView>
            <motion.a
              href="tel:+1234567890"
              className="btn-primary text-lg px-12 py-5 inline-flex items-center gap-4 rounded-lg font-semibold"
              whileHover={{ scale: 1.03, boxShadow: "0 20px 40px -10px rgba(196, 165, 116, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Schedule a Free Consultation
            </motion.a>
          </BlurFade>
        </div>
      </section>
    </>
  );
}
