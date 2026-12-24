import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = { href: string; children: React.ReactNode; variant?: "light" | "dark"; className?: string };

/** shadcn button styles on a link. */
export function Button({ href, children, variant = "light", className }: Props) {
  const cls = cn(buttonVariants({ variant: variant === "light" ? "default" : "outline", size: "pill" }), variant === "dark" && "backdrop-blur-md", className);
  return href.startsWith("mailto:") ? <a href={href} className={cls}>{children}</a> : <Link href={href} className={cls}>{children}</Link>;
}
