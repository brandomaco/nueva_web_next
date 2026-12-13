/** La X de la marca: dos flechas que se encuentran (el momento de eXperimentar). */
export default function XMark({ className = "", right = "currentColor", animate = false }: { className?: string; right?: string; animate?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path d="M8 10L26 32L8 54" stroke="currentColor" strokeWidth="12" className={animate ? "advance" : undefined} />
      <path d="M56 10L38 32L56 54" stroke={right} strokeWidth="12" className={animate ? "advance-back" : undefined} />
    </svg>
  );
}
