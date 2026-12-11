import { imageUrl } from '@/utils/imageUrl';
import { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiImage, FiLogOut, FiPackage, FiPieChart, FiTrendingUp } from 'react-icons/fi';
import { useAuth } from '@/contexts/AuthContext';
import { classNames } from '@/utils/format';

const adminLinks = [
  { label: 'Overview', href: '/admin/dashboard', icon: FiPieChart },
  { label: 'Rates', href: '/admin/dashboard?tab=rates', icon: FiTrendingUp },
  { label: 'Products', href: '/admin/dashboard?tab=products', icon: FiPackage },
  { label: 'Images', href: '/admin/dashboard?tab=images', icon: FiImage },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const { logout, user } = useAuth();

  return (
    <div className="min-h-screen bg-soft">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/70 bg-white/80 p-5 shadow-premium backdrop-blur-2xl lg:block">
        <Link to="/" className="flex items-center gap-3 rounded-[1.5rem] bg-ink p-3 text-white">
          <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-white"><img src={imageUrl('/images/logo.jpeg')} alt="Logo" className="h-full w-full object-cover" /></span>
          <div>
            <p className="font-black">Admin Panel</p>
            <p className="text-xs text-white/60">Premium Poultry</p>
          </div>
        </Link>
        <div className="mt-8 grid gap-2">
          {adminLinks.map(({ label, href, icon: Icon }) => (
            <NavLink key={href} to={href} className={({ isActive }) => classNames('flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black transition', isActive ? 'bg-royal text-white' : 'text-slate-600 hover:bg-soft hover:text-ink')}>
              <Icon /> {label}
            </NavLink>
          ))}
        </div>
        <div className="absolute inset-x-5 bottom-5 rounded-[1.5rem] bg-soft p-4">
          <p className="text-xs font-bold text-slate-500">Signed in as</p>
          <p className="truncate text-sm font-black text-ink">{user?.email}</p>
          <button onClick={logout} className="mt-3 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-black text-white"><FiLogOut /> Logout</button>
        </div>
      </aside>
      <main className="lg:pl-72">
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
