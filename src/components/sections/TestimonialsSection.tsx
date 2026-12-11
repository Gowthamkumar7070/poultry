import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import { testimonials } from '@/data/testimonials';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];
  const next = () => setActive((value) => (value + 1) % testimonials.length);
  const prev = () => setActive((value) => (value - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative overflow-hidden bg-premium-gradient py-20 text-white md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(255,255,255,0.18),transparent_25%)]" />
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center lg:px-6">
        <SectionHeader eyebrow="Testimonials" title="Customers trust the freshness" description="Animated customer review carousel for restaurants, caterers and home customers." />
        <div className="mt-12 rounded-[2.5rem] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-2xl md:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={testimonial.id} initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -32 }} transition={{ duration: 0.35 }}>
              <div className="flex justify-center gap-1 text-premiumGold">
                {Array.from({ length: testimonial.rating }).map((_, index) => <FiStar key={index} fill="currentColor" />)}
              </div>
              <blockquote className="mx-auto mt-6 max-w-3xl text-2xl font-black leading-snug md:text-4xl">“{testimonial.quote}”</blockquote>
              <p className="mt-7 text-lg font-black text-premiumGold">{testimonial.name}</p>
              <p className="text-sm text-white/60">{testimonial.role}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-3">
            <button onClick={prev} className="grid h-12 w-12 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" aria-label="Previous testimonial"><FiChevronLeft /></button>
            <button onClick={next} className="grid h-12 w-12 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" aria-label="Next testimonial"><FiChevronRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
