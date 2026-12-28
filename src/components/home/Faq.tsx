import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ } from "@/content/site";

export function Faq() {
  return (
    <section className="wide grid gap-12 py-24 sm:py-36 lg:grid-cols-2" aria-labelledby="faq-title">
      <h2 id="faq-title" className="title">Fair questions.</h2>
      <Accordion className="border-t border-line">
        {FAQ.map(([q, a]) => (
          <AccordionItem key={q} value={q} className="border-line">
            <AccordionTrigger className="py-6 text-left text-xl font-semibold tracking-[-0.03em] hover:no-underline sm:text-2xl">{q}</AccordionTrigger>
            <AccordionContent keepMounted className="max-w-[56ch] pb-7 text-lg leading-relaxed text-ink/70">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
