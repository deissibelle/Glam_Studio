import { Star, ExternalLink } from 'lucide-react';
import FadeUp from '@/components/FadeUp';
import { testimonials, salon } from '@/data/salon';
import { mapsUrl } from '@/lib/booking';

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="avis" className="bg-white py-20 sm:py-28">
      <div className="container-site">
        <FadeUp className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Avis clients</p>
          <h2 className="section-title mt-3">Elles nous font confiance</h2>
          <div className="gold-divider mt-5" />
        </FadeUp>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-navy/10 bg-cream p-6 shadow-card">
                <div className="flex gap-0.5" aria-label={`Note : ${t.rating} sur 5`}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  « {t.text} »
                </blockquote>
                <figcaption className="mt-4 text-sm font-medium text-navy">— {t.author}</figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.2}>
          <div className="mt-10 text-center">
            <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline-navy">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Voir nos avis sur Google
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
