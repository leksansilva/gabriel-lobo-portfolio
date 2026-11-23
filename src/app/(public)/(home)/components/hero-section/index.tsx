import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/app/(common)/components';
import { whatsappLink } from '@/app/(common)/constants';
import { Button } from '@/components/ui/button';
import { heroContent } from '../../constants';

const HeroSection = () => (
  <section
    id="inicio"
    className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center md:px-6 md:py-32"
  >
    <Reveal className="flex flex-col items-center gap-7">
      <p className="text-bronze text-xs font-medium tracking-[0.3em] uppercase">
        {heroContent.eyebrow}
      </p>
      <h1 className="text-forest max-w-4xl text-5xl text-balance md:text-7xl lg:text-8xl">
        {heroContent.title}
      </h1>
      <p className="text-muted-foreground max-w-2xl text-lg text-pretty md:text-2xl">
        {heroContent.description}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          asChild
          size="lg"
          className="h-12 rounded-full px-7 text-base"
          data-testid="hero-primary-action"
        >
          <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
            {heroContent.primaryAction.label}
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="border-forest/30 text-forest h-12 rounded-full px-7 text-base"
        >
          <Link href={heroContent.secondaryAction.href}>
            {heroContent.secondaryAction.label}
          </Link>
        </Button>
      </div>
      <ul className="mt-6 flex flex-col items-center gap-3 md:flex-row md:gap-8">
        {heroContent.highlights.map((highlight) => (
          <li key={highlight.label} className="flex items-center gap-3 text-sm">
            <span className="bg-forest/10 text-forest flex size-8 shrink-0 items-center justify-center rounded-full">
              <highlight.icon className="size-4" />
            </span>
            {highlight.label}
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
);

export default HeroSection;
