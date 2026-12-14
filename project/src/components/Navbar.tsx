import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/Logo';
import { salon } from '@/data/salon';
import { waLink, bookingMessage } from '@/lib/booking';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#pourquoi', label: 'Le salon' },
  { href: '#reservation', label: 'Réserver' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navBg = scrolled || open ? 'bg-cream/95 shadow-card backdrop-blur' : 'bg-transparent';

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${navBg}`}>
      <nav className="container-site flex h-16 items-center justify-between sm:h-20" aria-label="Navigation principale">
        <a href="#accueil" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo className="h-9 w-9 sm:h-10 sm:w-10" />
          <span
            className={`font-display text-lg tracking-wide transition-colors duration-300 sm:text-xl ${
              scrolled || open ? 'text-navy' : 'text-white'
            }`}
          >
            {salon.name}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 ${
                scrolled ? 'text-ink hover:text-blue-brand' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={waLink(bookingMessage('une réservation'))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !min-h-[44px] !px-5 !py-2.5 !text-sm"
          >
            Réserver
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors md:hidden ${
            scrolled || open ? 'text-navy' : 'text-white'
          }`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-navy/10 bg-cream/100 pb-4 md:hidden">
          <div className="container-site flex flex-col gap-1 pt-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-blue-soft"
              >
                {link.label}
              </a>
            ))}
            <a
              href={waLink(bookingMessage('une réservation'))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2"
            >
              Réserver sur WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
