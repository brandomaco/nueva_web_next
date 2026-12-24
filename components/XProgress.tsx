/** La X de la marca como avance: las dos flechas empiezan separadas y se encuentran al completar (value: 0 a 1). */
export default function XProgress({ value, className = "", right = "currentColor" }: { value: number; className?: string; right?: string }) {
  const gap = (1 - Math.min(1, Math.max(0, value))) * 26;
  const move = "transition-transform duration-500 ease-out-strong motion-reduce:transition-none";
  return (
    <svg viewBox="-30 0 124 64" fill="none" aria-hidden="true" className={className}>
      <path d="M8 10L26 32L8 54" stroke="currentColor" strokeWidth="12" className={move} style={{ transform: `translateX(${-gap}px)` }} />
      <path d="M56 10L38 32L56 54" stroke={right} strokeWidth="12" className={move} style={{ transform: `translateX(${gap}px)` }} />
    </svg>
  );
}
