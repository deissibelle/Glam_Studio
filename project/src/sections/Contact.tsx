import { Phone, MapPin, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import FadeUp from '@/components/FadeUp';
import { salon, hours } from '@/data/salon';
import { waLink, bookingMessage, mapsUrl } from '@/lib/booking';

const today = new Date().getDay();

export default function Contact() {
  return (
    <section id="contact" className="bg-cream py-20 sm:py-28">
      <div className="container-site">
        <FadeUp className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Nous trouver</p>
          <h2 className="section-title mt-3">Infos pratiques &amp; contact</h2>
          <div className="gold-divider mt-5" />
        </FadeUp>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <FadeUp className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
              <div>
                <h3 className="flex items-center gap-2 font-display text-xl text-navy">
                  <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
                  Horaires d’ouverture
                </h3>
                <table className="mt-4 w-full text-sm">
                  <tbody>
                    {hours.map((h) => (
                      <tr
                        key={h.day}
                        className={`${
                          h.day === today
                            ? 'bg-blue-soft font-medium text-navy'
                            : 'text-ink-soft'
                        } rounded-lg`}
                      >
                        <td className="rounded-l-lg py-2.5 pl-3">{h.label}{h.day === today && <span className="sr-only"> (aujourd’hui)</span>}</td>
                        <td className="rounded-r-lg py-2.5 pr-3 text-right">
                          {h.opens && h.closes ? `${h.opens} – ${h.closes}` : 'Fermé'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-4">
                <a href={`tel:${salon.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-sm text-ink transition-colors hover:text-blue-brand">
                  <Phone className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  {salon.phone}
                </a>
                <p className="flex items-start gap-3 text-sm text-ink">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    {salon.address}
                    <span className="mt-1 block text-xs text-ink-soft">
                      L’épingle exacte sera confirmée prochainement.
                    </span>
                  </span>
                </p>
              </div>

              <div className="mt-auto flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={waLink(bookingMessage('une réservation'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp flex-1"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp
                </a>
                <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Itinéraire
                </a>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-3">
            <div className="h-full overflow-hidden rounded-2xl border border-navy/10 shadow-card">
              <iframe
                title={`Carte de ${salon.city} — l’emplacement exact du salon sera confirmé`}
                src="https://www.openstreetmap.org/export/embed.html?bbox=11.4388%2C3.8111%2C11.5688%2C3.9111&layer=mapnik&marker=3.8611%2C11.5038"
                className="h-full min-h-[360px] w-full border-0"
                loading="lazy"
              />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
