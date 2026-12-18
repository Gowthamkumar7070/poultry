import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { classNames } from '@/utils/format';

type Variant = 'primary' | 'secondary' | 'ghost' | 'gold';

const styles: Record<Variant, string> = {
  primary: 'bg-royal text-white shadow-premium hover:-translate-y-0.5 hover:shadow-glow',
  secondary: 'bg-white text-ink border border-white/70 hover:bg-soft hover:-translate-y-0.5',
  ghost: 'bg-white/10 text-white border border-white/20 backdrop-blur-xl hover:bg-white/20',
  gold: 'bg-gold-gradient text-ink shadow-glow hover:-translate-y-0.5',
};

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

type LinkButtonProps = CommonProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children' | 'className'> & {
  to: string;
};

type ActionButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
  to?: never;
};

type ButtonProps = LinkButtonProps | ActionButtonProps;

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', className, ...rest } = props;
  const base = classNames(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-bold transition duration-300 focus:outline-none focus:ring-4 focus:ring-royal/20',
    styles[variant],
    className,
  );

  const ripple = <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />;

  if (rest.to !== undefined) {
    return (
      <motion.span whileTap={{ scale: 0.98 }}>
        <Link {...rest} className={base}>
          {ripple}
          <span className="relative z-10 flex items-center gap-2">{children}</span>
        </Link>
      </motion.span>
    );
  }

  return (
    <motion.span whileTap={{ scale: 0.98 }} className="inline-flex">
      <button {...rest} className={base}>
        {ripple}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </button>
    </motion.span>
  );
}
