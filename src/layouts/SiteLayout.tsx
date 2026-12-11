import { RunningFlock } from '@/components/ui/RunningFlock';
import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { MouseGlow } from '@/components/ui/MouseGlow';
import { businessInfo } from '@/data/business';
import { FaWhatsapp } from 'react-icons/fa';

export function SiteLayout() {
  return (
    <div className="relative min-h-screen">
      <MouseGlow />
      <RunningFlock />
      <Navbar />
      <a className="google-side" href="https://share.google/QfytO7yG5bsiQrarq" target="_blank" rel="noreferrer">Shop on Google ↗</a>
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
      <a
        href={`https://wa.me/${businessInfo.whatsapp}?text=Hello, I would like to ask about chicken and eggs.`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-2xl text-white shadow-2xl transition hover:-translate-y-1 lg:bottom-6"
        aria-label="WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
