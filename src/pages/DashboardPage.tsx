import { SEO } from '@/components/ui/SEO';
import { AnalyticsCards } from '@/components/charts/AnalyticsCards';
import { RateTrendChart } from '@/components/charts/RateTrendChart';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LiveRatesSection } from '@/components/sections/LiveRatesSection';
import { useRates } from '@/contexts/RateContext';
import { monthlyTrend, yesterdayRates } from '@/data/rates';

export function DashboardPage() {
  const { rates, history } = useRates();

  return (
    <>
      <SEO title="Poultry Rate Dashboard" path="/dashboard" />
      <section className="bg-soft px-4 pb-20 pt-36 lg:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Dashboard" title="Rate analytics dashboard" description="Today’s rates, yesterday’s rates, weekly trend, monthly trend, highest, lowest and average price metrics." />
          <div className="mt-12"><AnalyticsCards data={history} /></div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-6 shadow-premium">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-black text-ink">Today&apos;s Rates</h3>
                <span className="text-xs font-black uppercase tracking-[0.2em] text-royal">Live</span>
              </div>
              <div className="grid gap-3">
                {Object.entries(rates.rates).map(([key, value]) => <div key={key} className="flex justify-between rounded-2xl bg-soft px-4 py-3 text-sm font-bold"><span>{key.replace(/[A-Z]/g, (m) => ` ${m}`).trim()}</span><span>₹{value}</span></div>)}
              </div>
            </div>
            <div className="rounded-[2rem] bg-white p-6 shadow-premium">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-black text-ink">Yesterday&apos;s Rates</h3>
                <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Compare</span>
              </div>
              <div className="grid gap-3">
                {Object.entries(yesterdayRates.rates).map(([key, value]) => <div key={key} className="flex justify-between rounded-2xl bg-soft px-4 py-3 text-sm font-bold"><span>{key.replace(/[A-Z]/g, (m) => ` ${m}`).trim()}</span><span>₹{value}</span></div>)}
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-6 shadow-premium">
              <h3 className="mb-5 text-xl font-black text-ink">Weekly Trend</h3>
              <RateTrendChart data={history} type="line" />
            </div>
            <div className="rounded-[2rem] bg-white p-6 shadow-premium">
              <h3 className="mb-5 text-xl font-black text-ink">Monthly Trend</h3>
              <RateTrendChart data={monthlyTrend} type="area" />
            </div>
          </div>
        </div>
      </section>
      <LiveRatesSection compact />
    </>
  );
}
