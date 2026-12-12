export function FloatingFeathers({ subtle = false }: { subtle?: boolean }) {
  return (
    <div className={`feathers ${subtle ? 'feathers-subtle' : ''}`} aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <svg key={index} viewBox="0 0 72 92">
          <path d="M8 82C6 57 26 19 64 5c2 34-10 65-46 71L8 82Z" fill="currentColor" />
          <path d="M5 89 51 26M22 65l1-15m9 3 17-6m-8-6 2-13" fill="none" stroke="#b5c9e5" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}
