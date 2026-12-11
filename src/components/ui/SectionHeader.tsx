import { motion } from 'framer-motion';
import { fadeUp } from '@/animations/variants';

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({ eyebrow, title, description, align = 'center' }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      {eyebrow && (
        <p className="mb-3 inline-flex rounded-full border border-royal/10 bg-royal/10 px-4 py-1 text-xs font-black uppercase tracking-[0.25em] text-royal">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-black tracking-tight text-ink md:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-8 text-slate-600 md:text-lg">{description}</p>}
    </motion.div>
  );
}
