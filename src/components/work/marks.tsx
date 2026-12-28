import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * One mark per product, in the current text colour.
 * Fernway: its own brand file (freight-platform/design/brand). Mercury: the studio's own logo.
 * Kestrel: a K whose arms are a bird's wing and tail. Nexus CRM: an N made of two equal halves that meet.
 * Clinvolt: a C around a bolt, drawn here because we do not have the product's own logo file.
 * Resource Allocation: a block with a free corner, and the one person who fits it.
 */
const PATHS: Record<string, string> = {
  fernway: "M0 0H32V4H14L4 14V32H0ZM16 24H32V32H10V30ZM16 10H32V18H14L10 22V16Z",
  clinvolt: "M29.1 6.82A16 16 0 1 0 29.1 25.18L25 22.31A11 11 0 1 1 25 9.69ZM18.5 7.5 10.5 17.5H15.2L13.8 24.5 21.8 14.5H17.1Z",
  kestrel: "M0 0H8V32H0ZM10.5 15C10.5 6 17.5 0 32 0 31 9 24 15 10.5 15ZM10.5 17C24 17 31 23 32 32 17.5 32 10.5 26 10.5 17Z",
  "nexus-crm": "M6 0H9L14.9 8.43V20.43L9 12V32H0V6A6 6 0 0 1 6 0ZM26 32H23L17.1 23.57V11.57L23 20V0H32V26A6 6 0 0 1 26 32Z",
  "resource-allocation": "M0 0H14.5V17.5H32V32H0ZM24.75 0A7.25 7.25 0 1 1 24.75 14.5 7.25 7.25 0 1 1 24.75 0Z",
};

export function ProductMark({ slug, className, white = false }: { slug: string; className?: string; white?: boolean }) {
  if (slug === "mercury") return <Image src="/work/mercury/mark.png" alt="" width={640} height={341} sizes="220px" className={cn("w-auto", className, white ? "brightness-0 invert" : "brightness-0")} />;
  return <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("w-auto fill-current", className)}><path d={PATHS[slug]} /></svg>;
}
