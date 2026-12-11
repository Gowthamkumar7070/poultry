import { FormEvent, useState } from 'react';
import { FiSave } from 'react-icons/fi';
import { useRates } from '@/contexts/RateContext';
import { updateRates } from '@/services/ratesService';
import { parseWhatsAppRateMessage, sampleTeluguRateMessage } from '@/utils/rateParser';
import { DailyRates } from '@/types';

export function RateEditor() {
  const { rates, setRates } = useRates();
  const [form, setForm] = useState(rates.rates);
  const [message, setMessage] = useState(sampleTeluguRateMessage);
  const [saved, setSaved] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const next: DailyRates = {
      id: `manual-${new Date().toISOString()}`,
      date: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString(),
      source: 'manual',
      rates: form,
    };
    const updated = await updateRates(next);
    setRates(updated);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const parseMessage = () => {
    const parsed = parseWhatsAppRateMessage(message);
    setForm(parsed.rates);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <form onSubmit={submit} className="rounded-[2rem] bg-white p-6 shadow-premium">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-ink">Update Today&apos;s Rates</h2>
            <p className="text-sm text-slate-500">Manual admin update with instant UI refresh.</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full bg-royal px-5 py-3 text-sm font-black text-white"><FiSave /> Save</button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(form).map(([key, value]) => (
            <label key={key} className="grid gap-2 text-sm font-black text-ink">
              {key.replace(/[A-Z]/g, (m) => ` ${m}`).trim()}
              <input
                type="number"
                value={value}
                onChange={(event) => setForm((prev) => ({ ...prev, [key]: Number(event.target.value) }))}
                className="rounded-2xl border border-slate-200 px-4 py-3 font-bold outline-none focus:border-royal focus:ring-4 focus:ring-royal/10"
              />
            </label>
          ))}
        </div>
        {saved && <p className="mt-5 rounded-2xl bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-700">Rates saved and UI updated instantly.</p>}
      </form>

      <div className="rounded-[2rem] bg-ink p-6 text-white shadow-premium">
        <h2 className="text-2xl font-black">WhatsApp parser preview</h2>
        <p className="mt-2 text-sm leading-6 text-white/60">Do not automate WhatsApp here. Paste the morning group message to test the parser interface that a future backend worker can reuse.</p>
        <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={8} className="mt-5 w-full rounded-2xl border border-white/10 bg-white/10 p-4 text-sm outline-none focus:ring-4 focus:ring-white/10" />
        <button onClick={parseMessage} className="mt-4 rounded-full bg-gold-gradient px-5 py-3 text-sm font-black text-ink">Parse Into Form</button>
      </div>
    </div>
  );
}
