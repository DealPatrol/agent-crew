export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
    >
      <rect width="32" height="32" rx="8" fill="#1b4332" />
      <rect x="8" y="9" width="16" height="2.5" rx="1" fill="#e6b15a" />
      <rect x="8" y="15" width="16" height="2.5" rx="1" fill="#f3efe6" />
      <rect x="8" y="21" width="11" height="2.5" rx="1" fill="#f3efe6" />
    </svg>
  );
}
