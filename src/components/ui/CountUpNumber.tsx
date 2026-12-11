import { useCountUp } from '@/hooks/useCountUp';

export function CountUpNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const display = useCountUp(value);
  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
