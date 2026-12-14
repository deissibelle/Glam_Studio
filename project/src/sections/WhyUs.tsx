import { Home, GraduationCap, HeartHandshake, Leaf, Star } from 'lucide-react';
import FadeUp from '@/components/FadeUp';
import { whyUs, experienceBlock, salon } from '@/data/salon';

const icons = [Home, GraduationCap, HeartHandshake, Leaf];

export default function WhyUs() {
  return (
    <section id="pourquoi" className="bg-cream py-20 sm:py-28">
      <div className="container-site">
        <FadeUp className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
            Pourquoi {salon.name}
          </p>
          <h2 className="section-title mt-3">Bien plus qu’un salon</h2>
          <div className="gold-divider mt-5" />
        </FadeUp>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((item, i) => {
            const Icon = icons[i];
            return (
              <FadeUp key={item.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-navy/10 bg-white p-6 shadow-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-soft text-navy">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                </div>
              </FadeUp>
            );
          })}
        </div>

        <FadeUp delay={0.15}>
          <div className="relative mt-12 overflow-hidden rounded-2xl bg-navy p-8 text-center sm:p-14">
            <div className="absolute inset-x-0 top-0 h-px bg-gold/70" aria-hidden="true" />
            <div className="flex justify-center gap-1" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-gold text-gold" />
              ))}
            </div>
            <h3 className="mt-5 font-display text-2xl text-white sm:text-3xl">
              {experienceBlock.title}
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              {experienceBlock.description}
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
