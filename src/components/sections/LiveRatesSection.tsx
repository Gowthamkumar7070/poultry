import { motion } from 'framer-motion';
import { FiArrowDownRight, FiArrowUpRight, FiClock } from 'react-icons/fi';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CountUpNumber } from '@/components/ui/CountUpNumber';
import { RateIcon } from '@/components/ui/RateIcon';
import { useRates } from '@/contexts/RateContext';
import { getRateCards, yesterdayRates } from '@/data/rates';
import { formatTime } from '@/utils/format';
import { staggerContainer, fadeUp } from '@/animations/variants';
import { Button } from '@/components/ui/Button';

export function LiveRatesSection({ compact = false }: { compact?: boolean }) {
  const { rates, loading } = useRates();
  const cards = getRateCards(rates, yesterdayRates);

  return (
    <section id="live-rates" className="relative overflow-hidden bg-soft py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(11,94,215,0.10),transparent_25%),radial-gradient(circle_at_80%_10%,rgba(229,57,53,0.08),transparent_20%)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-6">
        <SectionHeader
          eyebrow="Live chicken rate"
          title="Today’s Poultry Rates"
          description="Premium animated cards connected to mock live data today, with Supabase and Vercel API interfaces ready for future WhatsApp automation."
        />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {cards.map((card) => {
            const delta = card.value - (card.previousValue || card.value);
            const rising = delta >= 0;
            return (
              <motion.article key={card.key} variants={fadeUp} className="group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-6 shadow-premium transition duration-300 hover:-translate-y-2">
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-royal/10 blur-2xl transition group-hover:bg-premiumGold/20" />
                <div className="absolute inset-x-0 bottom-0 h-1 bg-premium-gradient opacity-70" />
                <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                  <div className="flex items-start justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-royal/10 text-3xl text-royal transition group-hover:scale-110 group-hover:bg-royal group-hover:text-white">
                      <RateIcon name={card.icon} />
                    </div>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-black ${rising ? 'bg-crimson/10 text-crimson' : 'bg-emerald-500/10 text-emerald-600'}`}>
                      {rising ? <FiArrowUpRight /> : <FiArrowDownRight />}
                      {Math.abs(delta)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-500">{card.label}</p>
                    <p className="mt-2 text-4xl font-black tracking-tight text-ink">
                      {loading ? '...' : <CountUpNumber value={card.value} prefix="₹" />}
                      <span className="ml-1 text-base font-bold text-slate-400">/{card.unit}</span>
                    </p>
                    <p className="mt-4 flex items-center gap-2 text-xs font-bold text-slate-400">
                      <FiClock /> Last updated {formatTime(rates.updatedAt)}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
        {!compact && (
          <div className="mt-10 text-center">
            <Button to="/dashboard" variant="primary">View Analytics Dashboard</Button>
          </div>
        )}
      </div>
    </section>
  );
}
