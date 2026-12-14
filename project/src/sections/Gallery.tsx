import { useState } from 'react';
import FadeUp from '@/components/FadeUp';
import Lightbox from '@/components/Lightbox';
import { gallery, categoryLabels } from '@/data/salon';
import type { ServiceCategory } from '@/types';

type Filter = ServiceCategory | 'tout';

const filters: { value: Filter; label: string }[] = [
  { value: 'tout', label: 'Tout' },
  { value: 'coiffure', label: 'Coiffure' },
  { value: 'ongles', label: 'Ongles' },
  { value: 'soins', label: 'Soins' },
];

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('tout');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visible = gallery.filter((img) => filter === 'tout' || img.category === filter);

  return (
    <section id="galerie" className="bg-white py-20 sm:py-28">
      <div className="container-site">
        <FadeUp className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Galerie</p>
          <h2 className="section-title mt-3">Notre travail en images</h2>
          <div className="gold-divider mt-5" />
        </FadeUp>

        <FadeUp>
          <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrer la galerie">
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                aria-pressed={filter === f.value}
                className={`min-h-[44px] rounded-full px-5 text-sm font-medium transition-colors ${
                  filter === f.value
                    ? 'bg-navy text-white'
                    : 'bg-blue-soft text-navy hover:bg-navy/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </FadeUp>

        <div className="mt-10 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {visible.map((img, i) => (
            <FadeUp key={img.src} delay={Math.min(i * 0.05, 0.3)} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`Agrandir : ${img.alt}`}
                className="group block w-full overflow-hidden rounded-2xl bg-blue-soft shadow-card"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="sr-only">{categoryLabels[img.category]}</span>
              </button>
            </FadeUp>
          ))}
        </div>
      </div>

      <Lightbox
        images={visible}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
