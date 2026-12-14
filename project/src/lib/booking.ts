import { salon } from '@/data/salon';

export function formatPrice(price: number | null): string {
  return price === null ? 'Sur demande' : `${price.toLocaleString('fr-FR')} FCFA`;
}

export function waLink(message: string): string {
  return `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function bookingMessage(service: string): string {
  return `Bonjour ${salon.name}, je souhaite réserver : ${service}. Pouvez-vous me confirmer vos disponibilités ? Merci !`;
}

export function mapsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(salon.mapQuery)}`;
}
