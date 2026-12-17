export function Bolt({ className = "", strokeOnly = false }: { className?: string; strokeOnly?: boolean }) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" className={className} fill="none">
      <path
        d="M14.6 1 2 18.2h7.2L8.1 31 22 13.4h-7.6L14.6 1Z"
        fill={strokeOnly ? "none" : "currentColor"}
        stroke="currentColor"
        strokeWidth={strokeOnly ? 1.6 : 0}
        strokeLinejoin="round"
      />
    </svg>
  );
}
