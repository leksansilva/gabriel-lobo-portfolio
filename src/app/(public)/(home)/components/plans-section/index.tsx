import Link from 'next/link';
import { Check } from 'lucide-react';
import { Reveal, SectionHeading } from '@/app/(common)/components';
import { siteConfig, whatsappGreeting } from '@/app/(common)/constants';
import { buildWhatsAppLink } from '@/app/(common)/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { plansContent } from '../../constants';

const PlansSection = () => (
  <section id="planos" className="bg-secondary/60">
    <div className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow={plansContent.eyebrow}
          title={plansContent.title}
          description={plansContent.description}
        />
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {plansContent.items.map((plan, index) => (
          <Reveal key={plan.name} delay={index * 0.08} className="h-full">
            <article
              className={cn(
                'bg-card flex h-full flex-col gap-6 rounded-3xl border p-7',
                plan.isHighlighted &&
                  'bg-forest text-ivory border-forest shadow-xl'
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <h3
                  className={cn(
                    'text-3xl',
                    plan.isHighlighted ? 'text-ivory' : 'text-forest'
                  )}
                >
                  {plan.name}
                </h3>
                {plan.isHighlighted ? (
                  <Badge className="bg-gold text-charcoal shrink-0">
                    Mais escolhido
                  </Badge>
                ) : null}
              </div>
              <ul className="flex flex-1 flex-col gap-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="text-gold mt-0.5 size-4 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                size="lg"
                variant={plan.isHighlighted ? 'secondary' : 'default'}
                className={cn(
                  'h-11 rounded-full',
                  plan.isHighlighted && 'bg-ivory text-forest hover:bg-ivory/90'
                )}
              >
                <Link
                  href={buildWhatsAppLink(
                    siteConfig.whatsappNumber,
                    `${whatsappGreeting} Fiquei interessado no plano ${plan.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`plan-action-${plan.name.toLowerCase()}`}
                >
                  {plansContent.action.label}
                </Link>
              </Button>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="text-muted-foreground mx-auto mt-8 max-w-2xl text-center text-sm">
        {plansContent.disclaimer}
      </p>
    </div>
  </section>
);

export default PlansSection;
