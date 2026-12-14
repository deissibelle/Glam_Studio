import { MessageCircle } from 'lucide-react';
import { waLink, bookingMessage } from '@/lib/booking';

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink(bookingMessage('une réservation'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Réserver sur WhatsApp"
      className="btn-whatsapp fixed bottom-5 right-4 z-50 gap-0 !rounded-full !bg-[#25D366] !px-0 shadow-lifted hover:!bg-[#1FB855] sm:bottom-6 sm:right-6 sm:gap-2 sm:!px-5"
    >
      <span className="flex h-14 w-14 items-center justify-center sm:w-auto">
        <MessageCircle className="h-7 w-7 sm:h-5 sm:w-5" aria-hidden="true" />
      </span>
      <span className="hidden pr-1 sm:inline">Réserver</span>
    </a>
  );
}
