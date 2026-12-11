import { RateHistoryPoint } from '@/types';

export function HistoryTable({ data, onDelete }: { data: RateHistoryPoint[]; onDelete?: (date: string) => void }) {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-premium">
      <div className="border-b border-slate-100 p-6">
        <h2 className="text-2xl font-black text-ink">Rate History</h2>
        <p className="text-sm text-slate-500">Delete works in local demo mode. In production, wire it to Supabase RLS policies.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-soft text-xs uppercase tracking-wider text-slate-500">
            <tr>
              {['Date', 'Farm', 'Live Bird', 'Dressed', 'Skinless', 'Eggs', 'Action'].map((header) => <th key={header} className="px-5 py-4">{header}</th>)}
            </tr>
          </thead>
          <tbody>
            {data.slice().reverse().map((row, index) => (
              <tr key={`${row.date}-${index}`} className="border-t border-slate-100">
                <td className="px-5 py-4 font-black text-ink">{row.date}</td>
                <td className="px-5 py-4">₹{row.farmRate}</td>
                <td className="px-5 py-4">₹{row.liveBirdRate}</td>
                <td className="px-5 py-4">₹{row.dressedChicken}</td>
                <td className="px-5 py-4">₹{row.skinlessChicken}</td>
                <td className="px-5 py-4">₹{row.eggsRate}</td>
                <td className="px-5 py-4"><button onClick={() => onDelete?.(row.date)} className="rounded-full bg-crimson/10 px-3 py-1 text-xs font-black text-crimson">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
