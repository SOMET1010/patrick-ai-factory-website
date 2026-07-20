import { useId } from "react";

// Patrick AI Factory monogram: a stylised "gate" (two pillars + lintel) on a
// brand→accent gradient tile. Evokes the platform's governance/"gate" identity
// and replaces the placeholder letter mark.
export function Logo({ size = 32, className }: { size?: number; className?: string }) {
  const gradId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label="Patrick AI Factory"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c5cff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${gradId})`} />
      <path
        d="M8 22.5V13l8-4.5 8 4.5v9.5"
        fill="none"
        stroke="#0a0a12"
        strokeOpacity="0.92"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 22.5v-5h6v5"
        fill="none"
        stroke="#0a0a12"
        strokeOpacity="0.92"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
