import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';
import Logo from '@/components/Logo';
import { salon, socials, hours } from '@/data/salon';
import { waLink, bookingMessage } from '@/lib/booking';

const quickLinks = [
  { href: '#services', label: 'Services' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#pourquoi', label: 'Le salon' },
  { href: '#reservation', label: 'Réserver' },
  { href: '#contact', label: 'Contact' },
];

const socialLinks = [
  { key: 'instagram', url: socials.instagram, label: 'Instagram', Icon: Instagram },
  { key: 'facebook', url: socials.facebook, label: 'Facebook', Icon: Facebook },
] as const;

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-site py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <span className="font-display text-xl">{salon.name}</span>
            </div>
            <p className="mt-4 text-sm italic leading-relaxed text-white/70">{salon.tagline}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Salon de coiffure et de beauté à {salon.city}.
            </p>
          </div>

          <nav aria-label="Liens rapides">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Horaires</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" aria-hidden="true" />
                <span>Lun – Sam : 9h00 – 19h00</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" aria-hidden="true" />
                <span>Dimanche : Fermé</span>
              </li>
            </ul>
            <h3 className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-gold">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>
                <a
                  href={`tel:${salon.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold/80" aria-hidden="true" />
                  {salon.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/80" aria-hidden="true" />
                <span>{salon.city}, {salon.country}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Réserver</h3>
            <a
              href={waLink(bookingMessage('une réservation'))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-4 w-full"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp
            </a>
            {socialLinks.some((s) => s.url) && (
              <div className="mt-5 flex gap-3">
                {socialLinks
                  .filter((s) => s.url)
                  .map(({ key, url, label, Icon }) => (
                    <a
                      key={key}
                      href={url as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {salon.name} · {salon.city}, {salon.country} ·{' '}
            <a
              href="https://github.com/deissibelle"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 transition-colors hover:text-white hover:underline"
            >
              Site conçu par Sibelle Web Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
