const feathers = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  left: `${(index * 17) % 95}%`,
  delay: `${index * 0.45}s`,
  duration: `${6 + (index % 5)}s`,
  size: 14 + (index % 4) * 6,
}));

export function FloatingFeathers({ subtle = false }: { subtle?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {feathers.map((feather) => (
        <span
          key={feather.id}
          className="absolute select-none text-premiumGold/60 blur-[0.2px]"
          style={{
            left: feather.left,
            top: '-8%',
            fontSize: feather.size,
            animation: `featherFall ${feather.duration} linear ${feather.delay} infinite`,
            opacity: subtle ? 0.28 : 0.55,
          }}
        >
          🪶
        </span>
      ))}
    </div>
  );
}
