import { FormEvent, useState } from 'react';
import { FiClock, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { businessInfo } from '@/data/business';

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section className="bg-soft py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionHeader eyebrow="Contact" title="Order fresh poultry in one tap" description="Phone, WhatsApp, map, hours, call button and a modern contact form ready for production integration." />
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-5">
            {[
              { label: 'Phone', value: businessInfo.phone, icon: FiPhone, href: `tel:${businessInfo.phone}` },
              { label: 'WhatsApp', value: 'Instant ordering available', icon: FaWhatsapp, href: `https://wa.me/${businessInfo.whatsapp}` },
              { label: 'Address', value: businessInfo.address, icon: FiMapPin },
              { label: 'Business Hours', value: businessInfo.hours, icon: FiClock },
            ].map(({ label, value, icon: Icon, href }) => (
              <a key={label} href={href || '#'} className="rounded-[2rem] border border-white/80 bg-white p-6 shadow-premium transition hover:-translate-y-1">
                <div className="flex gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-royal/10 text-xl text-royal"><Icon /></span>
                  <div>
                    <p className="text-sm font-bold text-slate-500">{label}</p>
                    <p className="mt-1 font-black text-ink">{value}</p>
                  </div>
                </div>
              </a>
            ))}
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${businessInfo.phone}`} className="inline-flex w-full items-center justify-center rounded-full bg-royal px-6 py-3 text-sm font-black text-white shadow-premium transition hover:-translate-y-1">Call Now</a>
              <a href={`https://wa.me/${businessInfo.whatsapp}?text=Hi, I want to order chicken.`} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-black text-white shadow-premium transition hover:-translate-y-1"><FaWhatsapp /> WhatsApp</a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] bg-white shadow-premium">
            <iframe src={businessInfo.mapEmbedUrl} loading="lazy" className="h-72 w-full border-0" title="Google Maps" />
            <form onSubmit={submit} className="grid gap-4 p-6 md:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                <input required placeholder="Your name" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-royal focus:ring-4 focus:ring-royal/10" />
                <input required placeholder="Phone number" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-royal focus:ring-4 focus:ring-royal/10" />
              </div>
              <textarea required placeholder="Tell us what you need today" rows={4} className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-royal focus:ring-4 focus:ring-royal/10" />
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-royal px-6 py-3 font-black text-white shadow-premium transition hover:-translate-y-1"><FiSend /> Send Enquiry</button>
              {sent && <p className="rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-700">Thanks! This demo form is ready to connect to Supabase Edge Functions, Formspree or your CRM.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
