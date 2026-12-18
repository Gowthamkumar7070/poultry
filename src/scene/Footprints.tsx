export function Footprints() {
  return (
    <div className="steps" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <svg viewBox="0 0 32 38" key={i}>
          <path d="M15 28Q11 30 10 35Q15 34 18 29Q21 27 20 24Q31 14 30 8Q24 11 18 21Q20 9 16 1Q12 8 14 21Q7 12 1 11Q4 18 13 25Q12 28 15 28Z" />
        </svg>
      ))}
    </div>
  );
}
