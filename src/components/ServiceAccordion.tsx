import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type Item = { name: string; desc: string; includes: string };

export default function ServiceAccordion({ items }: { items: Item[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-ash">
      {items.map((it, i) => (
        <AccordionItem key={it.name} value={it.name} className="border-b border-ash">
          <AccordionTrigger className="items-center gap-5 py-6 text-left hover:no-underline [&>svg]:size-5">
            <span className="flex items-center gap-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-[14px] text-white">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-[20px] leading-[1.3] font-medium md:text-[24px]">{it.name}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="h-auto pt-1 pb-10 pl-15">
            <p className="text-[18px] leading-[1.5] font-normal text-ink md:text-[20px]">{it.desc}</p>
            <p className="mt-4 text-[16px] leading-[1.5] font-normal text-graphite md:text-[18px]">
              <span className="text-ink">Includes:</span> {it.includes}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
