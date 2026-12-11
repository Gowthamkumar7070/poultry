import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { AdminShell } from '@/components/admin/AdminShell';
import { RateEditor } from '@/components/admin/RateEditor';
import { ProductManager } from '@/components/admin/ProductManager';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { HistoryTable } from '@/components/admin/HistoryTable';
import { AnalyticsCards } from '@/components/charts/AnalyticsCards';
import { RateTrendChart } from '@/components/charts/RateTrendChart';
import { SEO } from '@/components/ui/SEO';
import { useRates } from '@/contexts/RateContext';
import { deleteHistoryEntry } from '@/services/ratesService';

export function AdminDashboardPage() {
  const location = useLocation();
  const tab = new URLSearchParams(location.search).get('tab') || 'overview';
  const { history, setHistory } = useRates();

  const content = useMemo(() => {
    if (tab === 'rates') return <RateEditor />;
    if (tab === 'products') return <ProductManager />;
    if (tab === 'images') return <ImageUploader />;
    return (
      <div className="grid gap-6">
        <AnalyticsCards data={history} />
        <div className="rounded-[2rem] bg-white p-6 shadow-premium">
          <h2 className="mb-5 text-2xl font-black text-ink">Weekly live rate trend</h2>
          <RateTrendChart data={history} type="bar" />
        </div>
        <RateEditor />
        <HistoryTable data={history} onDelete={async (date) => setHistory(await deleteHistoryEntry(date))} />
      </div>
    );
  }, [tab, history, setHistory]);

  return (
    <>
      <SEO title="Admin Dashboard" path="/admin/dashboard" />
      <AdminShell>
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-royal">Owner dashboard</p>
            <h1 className="mt-2 text-4xl font-black text-ink">Manage Poultry Website</h1>
          </div>
          <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-black text-emerald-700">Instant local updates enabled</span>
        </div>
        {content}
      </AdminShell>
    </>
  );
}
