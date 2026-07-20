import type { SVGProps } from "react";

// Monochrome, stroke-based icons (inherit `currentColor`) — a single coherent
// set replacing the saturated emoji markers, for an Enterprise/DevTool feel.
export type IconName =
  | "shield"
  | "scale"
  | "puzzle"
  | "lock"
  | "workflow"
  | "book";

const PATHS: Record<IconName, React.ReactNode> = {
  shield: <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />,
  scale: (
    <>
      <path d="M12 4v16M7 20h10M5 8h14l-3 6a3 3 0 0 1-4 0zM5 8l3 6a3 3 0 0 1-4 0z" />
      <path d="M12 4l7 4M12 4L5 8" />
    </>
  ),
  puzzle: (
    <path d="M10 4a2 2 0 0 1 4 0c0 1 .5 1.5 1.5 1.5H18v3.5c0 1 .5 1.5 1.5 1.5a2 2 0 0 1 0 4c-1 0-1.5.5-1.5 1.5V20h-3.5c-1 0-1.5-.5-1.5-1.5a2 2 0 0 0-4 0C9 19.5 8.5 20 7.5 20H4v-3.5C4 15.5 3.5 15 2.5 15" />
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  workflow: (
    <>
      <rect x="3" y="4" width="7" height="5" rx="1.5" />
      <rect x="14" y="15" width="7" height="5" rx="1.5" />
      <path d="M6.5 9v3.5A2.5 2.5 0 0 0 9 15h8.5" />
    </>
  ),
  book: (
    <path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 0-2 2zM5 4v16M18 20a2 2 0 0 1 2 2" />
  ),
};

export function Icon({
  name,
  size = 24,
  ...props
}: { name: IconName; size?: number } & Omit<SVGProps<SVGSVGElement>, "name">) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {PATHS[name]}
    </svg>
  );
}
