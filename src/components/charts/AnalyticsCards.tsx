import { FiActivity, FiArrowDown, FiArrowUp, FiBarChart2 } from 'react-icons/fi';
import { RateHistoryPoint } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';

export function AnalyticsCards({ data }: { data: RateHistoryPoint[] }) {
  const values = data.flatMap((point) => [point.farmRate, point.liveBirdRate, point.dressedChicken, point.skinlessChicken, point.eggsRate]);
  const highest = Math.max(...values);
  const lowest = Math.min(...values);
  const average = Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
  const stats = [
    { label: 'Highest Price', value: highest, icon: FiArrowUp, tone: 'text-crimson bg-crimson/10' },
    { label: 'Lowest Price', value: lowest, icon: FiArrowDown, tone: 'text-emerald-600 bg-emerald-500/10' },
    { label: 'Average Price', value: average, icon: FiActivity, tone: 'text-royal bg-royal/10' },
    { label: 'Tracked Points', value: values.length, icon: FiBarChart2, tone: 'text-premiumGold bg-premiumGold/10' },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, tone }) => (
        <GlassCard key={label} className="p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-500">{label}</p>
              <p className="mt-2 text-3xl font-black text-ink">{label === 'Tracked Points' ? value : `₹${value}`}</p>
            </div>
            <span className={`grid h-12 w-12 place-items-center rounded-2xl text-xl ${tone}`}><Icon /></span>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
