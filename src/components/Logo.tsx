export function OwlMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <ellipse cx="50" cy="56" rx="32" ry="34" fill="#8B5CF6" />
      <circle cx="37" cy="48" r="12" fill="#fff" />
      <circle cx="63" cy="48" r="12" fill="#fff" />
      <circle cx="37" cy="48" r="5" fill="#1e293b" />
      <circle cx="63" cy="48" r="5" fill="#1e293b" />
      <polygon points="46,58 54,58 50,68" fill="#F59E0B" />
      <polygon points="24,28 34,36 22,40" fill="#7C3AED" />
      <polygon points="76,28 66,36 78,40" fill="#7C3AED" />
    </svg>
  );
}
