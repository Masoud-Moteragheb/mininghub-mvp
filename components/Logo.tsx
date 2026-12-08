export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <span className={`flex items-center justify-center rounded-lg bg-ink ${className}`} aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E9A47E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20l6-12 4 7 3-4 5 9z" />
        <path d="M14 4c1.5 2 1.5 3.5 0 5" />
      </svg>
    </span>
  );
}
