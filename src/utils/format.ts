export const formatCurrency = (value: number, unit = 'kg') => `₹${Math.round(value)} / ${unit}`;

export const formatTime = (iso: string) =>
  new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: 'short',
  }).format(new Date(iso));

export const classNames = (...items: Array<string | false | null | undefined>) => items.filter(Boolean).join(' ');

export const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
