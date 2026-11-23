import { Reveal, SectionHeading } from '@/app/(common)/components';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqContent } from '../../constants';

const FaqSection = () => (
  <section id="duvidas" className="bg-forest text-ivory">
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
      <Reveal>
        <SectionHeading
          tone="ivory"
          eyebrow={faqContent.eyebrow}
          title={faqContent.title}
        />
      </Reveal>
      <Reveal delay={0.1}>
        <Accordion type="single" collapsible className="gap-2">
          {faqContent.items.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`faq-${index}`}
              className="border-ivory/15 bg-ivory/5 rounded-2xl border px-5 not-last:border-b"
            >
              <AccordionTrigger
                className="text-ivory **:data-[slot=accordion-trigger-icon]:text-gold py-4 font-sans text-base font-medium tracking-normal hover:no-underline"
                data-testid={`faq-trigger-${index}`}
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-ivory/80 pb-5 text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);

export default FaqSection;
