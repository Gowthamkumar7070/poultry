import { SectionHeader } from '@/components/ui/SectionHeader';
import { RateTrendChart } from '@/components/charts/RateTrendChart';
import { AnalyticsCards } from '@/components/charts/AnalyticsCards';
import { useRates } from '@/contexts/RateContext';
import { Button } from '@/components/ui/Button';

export function DashboardPreview() {
  const { history } = useRates();
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionHeader eyebrow="Analytics" title="Dashboard-grade rate intelligence" description="Daily rates, weekly trend, monthly trend and high-level pricing stats for smarter business decisions." />
        <div className="mt-12">
          <AnalyticsCards data={history} />
        </div>
        <div className="mt-6 rounded-[2rem] border border-slate-100 bg-white p-4 shadow-premium md:p-8">
          <RateTrendChart data={history} type="line" />
        </div>
        <div className="mt-10 text-center">
          <Button to="/dashboard" variant="primary">Open Full Dashboard</Button>
        </div>
      </div>
    </section>
  );
}
