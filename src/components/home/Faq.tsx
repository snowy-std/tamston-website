import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ } from "@/content/site";

/* shadcn Accordion */
export function Faq() {
  return (
    <section className="wrap grid gap-12 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="faq-title">
      <h2 id="faq-title" className="title-lg">
        Fair <span className="accent text-dim">questions.</span>
      </h2>
      <Accordion className="border-t border-line">
        {FAQ.map(([q, a]) => (
          <AccordionItem key={q} value={q} className="border-line">
            <AccordionTrigger className="py-6 text-left text-lg font-medium hover:no-underline sm:text-xl">{q}</AccordionTrigger>
            <AccordionContent keepMounted className="pb-6 text-base leading-relaxed text-dim">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
