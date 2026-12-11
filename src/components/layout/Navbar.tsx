import { imageUrl } from '@/utils/imageUrl';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '@/data/business';
import { useScrollPosition } from '@/hooks/useScrollPosition';

import { classNames } from '@/utils/format';

export function Navbar() {
  const isScrolled = useScrollPosition(28);
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    classNames(
      'relative rounded-full px-3 py-2 text-sm font-bold transition',
      isScrolled ? 'text-ink hover:text-royal' : 'text-white/85 hover:text-white',
      isActive && (isScrolled ? 'bg-royal/10 text-royal' : 'bg-white/15 text-white'),
    );

  return (
    <header
      className={classNames(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        isScrolled ? 'bg-white/95 shadow-lg shadow-royal/10 backdrop-blur-2xl' : 'bg-[#102d9c]',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-6">
        <Link to="/" className="group flex items-center gap-3"><img src={imageUrl('/images/vijetha-telugu.png')} width="116" height="56" alt="విజేత పౌల్ట్రీ సెంటర్ — Vijetha Poultry Center" className="h-14 w-auto object-contain" /></Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} to={link.href} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        

        <button
          onClick={() => setOpen((value) => !value)}
          className={classNames('rounded-full p-3 lg:hidden', isScrolled ? 'bg-ink text-white' : 'bg-white/15 text-white backdrop-blur-xl')}
          aria-label="Open navigation"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mx-4 mb-4 rounded-[2rem] border border-white/60 bg-white/95 p-4 shadow-premium backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
          >
            <div className="grid gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    classNames('rounded-2xl px-4 py-3 font-bold transition', isActive ? 'bg-royal text-white' : 'text-ink hover:bg-soft')
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
