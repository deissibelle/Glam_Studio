import { ShieldCheck, Sparkles, Users, CalendarDays } from 'lucide-react';
import FadeUp from '@/components/FadeUp';
import { salon, heroImage } from '@/data/salon';
import { waLink, bookingMessage } from '@/lib/booking';

const badges = [
  { icon: ShieldCheck, label: 'Hygiène irréprochable' },
  { icon: Sparkles, label: 'Produits de qualité' },
  { icon: Users, label: 'Équipe professionnelle' },
  { icon: CalendarDays, label: 'Lun–Sam · 9h–19h' },
];

export default function Hero() {
  return (
    <section id="accueil" className="relative flex min-h-screen items-center justify-center">
      <img
        src={heroImage.src}
        alt={heroImage.alt}
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-900/70 to-navy-950/90" />

      <div className="container-site relative z-10 flex flex-col items-center pb-20 pt-28 text-center">
        <FadeUp>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-gold-soft sm:text-sm">
            {salon.name} · {salon.city}
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="max-w-3xl font-display text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
            {salon.tagline}
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Coiffure, ongles et soins du visage dans un cadre moderne et élégant, au cœur de{' '}
            {salon.city}.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href={waLink(bookingMessage('une réservation'))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto"
            >
              Réserver sur WhatsApp
            </a>
            <a href="#services" className="btn-secondary w-full sm:w-auto">
              Découvrir nos services
            </a>
          </div>
        </FadeUp>

        <FadeUp delay={0.45} className="w-full">
          <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {badges.map((badge) => (
              <li
                key={badge.label}
                className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-white/80 sm:text-sm"
              >
                <badge.icon className="h-4 w-4 text-gold" aria-hidden="true" />
                {badge.label}
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}
