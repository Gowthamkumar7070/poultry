import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { classNames } from '@/utils/format';

export function GlassCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={classNames(
        'relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-premium backdrop-blur-2xl',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(11,94,215,0.13),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(229,57,53,0.10),transparent_35%)]" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
