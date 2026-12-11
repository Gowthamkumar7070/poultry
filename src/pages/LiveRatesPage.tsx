import { SEO } from '@/components/ui/SEO';
import { LiveRatesSection } from '@/components/sections/LiveRatesSection';
import { DashboardPreview } from '@/components/sections/DashboardPreview';

export function LiveRatesPage() {
  return (
    <>
      <SEO title="Live Poultry Rates" description="View today’s live chicken, farm, dressed chicken, skinless chicken and egg rates." path="/live-rates" />
      <div className="pt-20">
        <LiveRatesSection />
        <DashboardPreview />
      </div>
    </>
  );
}
