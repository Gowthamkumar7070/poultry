import { useMouseGlow } from '@/hooks/useMouseGlow';

export function MouseGlow() {
  const { x, y } = useMouseGlow();
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
      style={{
        background: `radial-gradient(circle at ${x}% ${y}%, rgba(11, 94, 215, 0.10), transparent 28%)`,
      }}
      aria-hidden
    />
  );
}
