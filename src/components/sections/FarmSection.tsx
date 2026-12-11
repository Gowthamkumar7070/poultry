import { FiAward, FiDroplet, FiShield, FiTruck } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { GlassCard } from '@/components/ui/GlassCard';
import { FarmStory } from './FarmStory';
import { staggerContainer, fadeUp } from '@/animations/variants';

const standards = [
  { title: 'Daily Freshness', text: 'Fresh birds and meat flow into the store every day with clear rate visibility.', icon: FiAward },
  { title: 'Clean Handling', text: 'Clean preparation surfaces, careful packing and fast handover for customers.', icon: FiDroplet },
  { title: 'Farm Monitoring', text: 'Poultry batches are observed for health, activity and consistent growth.', icon: FiShield },
  { title: 'Fast Supply', text: 'Retail, home and bulk restaurant orders are handled with dependable turnaround.', icon: FiTruck },
];

const timeline = [
  'Farm batch monitoring',
  'Morning rate confirmation',
  'Fresh processing and packing',
  'Customer pickup or delivery',
];

export function FarmSection() {
  return (
    <section className="relative overflow-hidden bg-soft py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(247,183,49,0.16),transparent_25%)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-6">
        <SectionHeader eyebrow="Poultry Farm" title="From farm care to fresh counter" description="Explore the flock, chicken cuts and eggs at Vijetha." />

        <FarmStory />
        <div className="mt-12">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-5 md:grid-cols-2">
            {standards.map(({ title, text, icon: Icon }) => (
              <motion.div key={title} variants={fadeUp}>
                <GlassCard className="p-5">
                  <div className="flex gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-royal/10 text-xl text-royal"><Icon /></span>
                    <div>
                      <h3 className="font-black text-ink">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mt-12 rounded-[2rem] bg-ink p-6 text-white shadow-premium md:p-10">
          <h3 className="text-2xl font-black">Poultry process timeline</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {timeline.map((item, index) => (
              <div key={item} className="relative rounded-[1.5rem] border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-gradient text-sm font-black text-ink">{index + 1}</span>
                <p className="mt-4 font-bold text-white/90">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
