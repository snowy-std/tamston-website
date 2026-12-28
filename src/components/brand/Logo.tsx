import { cn } from "@/lib/utils";

/** The Tamston mark: two routed lines converging into one. */
export function Mark({ className, plain = false }: { className?: string; plain?: boolean }) {
  return (
    <svg viewBox="6.8 22.8 106.4 80.4" className={cn("h-6 w-auto", className)} aria-hidden="true">
      <defs>
        <linearGradient id="tamston-mark" gradientUnits="userSpaceOnUse" x1="10" y1="22" x2="110" y2="104">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#E6E8EE" />
          <stop offset="1" stopColor="#9DB0FF" />
        </linearGradient>
      </defs>
      <path
        d="M10 26H39A16 16 0 0 1 55 42V100M110 26H81A16 16 0 0 0 65 42V100M20 36H39A6 6 0 0 1 45 42V90M100 36H81A6 6 0 0 0 75 42V90"
        fill="none"
        stroke={plain ? "currentColor" : "url(#tamston-mark)"}
        strokeWidth="6.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className, plain = false }: { className?: string; plain?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark plain={plain} />
      <span className="text-[17px] font-semibold tracking-[-0.03em]">Tamston</span>
    </span>
  );
}
