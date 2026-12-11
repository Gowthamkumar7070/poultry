import { NavLink } from 'react-router-dom';
import { FiHome, FiPhone, FiGrid, FiImage } from 'react-icons/fi';
import { classNames } from '@/utils/format';

const items = [
  { label: 'Home', href: '/', icon: FiHome },
  { label: 'Products', href: '/products', icon: FiGrid },
  { label: 'Gallery', href: '/gallery', icon: FiImage },
  { label: 'Contact', href: '/contact', icon: FiPhone },
];

export function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-3 bottom-3 z-50 rounded-[1.5rem] border border-white/70 bg-white/90 px-2 py-2 shadow-premium backdrop-blur-2xl lg:hidden">
      <div className="grid grid-cols-4 gap-1">
        {items.map(({ label, href, icon: Icon }) => (
          <NavLink
            key={href}
            to={href}
            className={({ isActive }) =>
              classNames('flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-black', isActive ? 'bg-royal text-white' : 'text-slate-500')
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
