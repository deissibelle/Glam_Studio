import { Scissors, Hand, Sparkles, CalendarCheck } from 'lucide-react';
import FadeUp from '@/components/FadeUp';
import { services, categoryLabels } from '@/data/salon';
import { formatPrice, waLink, bookingMessage } from '@/lib/booking';
import type { ServiceCategory } from '@/types';

const categoryIcons: Record<ServiceCategory, typeof Scissors> = {
  coiffure: Scissors,
  ongles: Hand,
  soins: Sparkles,
};

const categories: ServiceCategory[] = ['coiffure', 'ongles', 'soins'];

const categoryIntro: Record<ServiceCategory, string> = {
  coiffure: 'Coupes, tresses, tissages, colorations et soins capillaires.',
  ongles: 'Manucure, pédicure et pose de gel pour des mains et des pieds impeccables.',
  soins: 'Nettoyage de peau, hydratation et rituels bonne mine.',
};

function ServiceCard({ name, description, price }: { name: string; description: string; price: number | null }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-lifted">
      <h4 className="font-display text-lg text-navy">{name}</h4>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-gold">{formatPrice(price)}</span>
        <a
          href={waLink(bookingMessage(name))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-blue-soft px-4 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-white"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          Réserver
        </a>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-cream py-20 sm:py-28">
      <div className="container-site">
        <FadeUp className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Nos prestations</p>
          <h2 className="section-title mt-3">Des soins pour chaque envie</h2>
          <div className="gold-divider mt-5" />
        </FadeUp>

        {categories.map((category) => {
          const Icon = categoryIcons[category];
          const list = services.filter((s) => s.category === category);
          return (
            <div key={category} className="mt-14">
              <FadeUp>
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-navy">{categoryLabels[category]}</h3>
                    <p className="text-sm text-ink-soft">{categoryIntro[category]}</p>
                  </div>
                  <span
                    className="hidden h-px flex-1 bg-gold/60 sm:ml-4 sm:block"
                    aria-hidden="true"
                  />
                </div>
              </FadeUp>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((service, i) => (
                  <FadeUp key={service.id} delay={Math.min(i * 0.06, 0.3)}>
                    <ServiceCard
                      name={service.name}
                      description={service.description}
                      price={service.price}
                    />
                  </FadeUp>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
