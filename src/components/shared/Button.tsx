import Link from "next/link";
import { cn } from "@/lib/utils";

/** The one button shape on the site. */
export const pill = "inline-flex h-12 items-center gap-2 rounded-full px-6 text-base font-semibold tracking-[-0.02em] transition-colors";

export function Button({ href, children, variant = "solid", className }: { href: string; children: React.ReactNode; variant?: "solid" | "line"; className?: string }) {
  const cls = cn(pill, variant === "solid" ? "bg-ink text-white hover:bg-ink/80" : "ring-1 ring-current/25 hover:bg-current/5", className);
  return href.startsWith("mailto:") ? <a href={href} className={cls}>{children}</a> : <Link href={href} className={cls}>{children}</Link>;
}
