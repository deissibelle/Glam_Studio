import type {
  DayHours,
  GalleryImage,
  OpeningHoursSpec,
  Service,
  SocialLinks,
  Testimonial,
} from '@/types';

/* ------------------------------------------------------------------
 * FERNANDA BEAUTY — toutes les données du salon sont centralisées ici.
 * Modifiez ce fichier seul pour adapter le site à un autre salon.
 * ------------------------------------------------------------------ */

export const salon = {
  name: 'Fernanda Beauty',
  tagline: "L'élégance qui vous ressemble.",
  city: 'Yaoundé',
  country: 'Cameroun',
  // Numéro de démonstration — remplacez par le vrai numéro du salon.
  phone: '+237651636297',
  // Numéro WhatsApp au format international sans "+" ni espaces.
  whatsapp: '237651636297',
  // Adresse exacte à confirmer — ne pas inventer de rue.
  address: '[adresse exacte à confirmer], Yaoundé, Cameroun',
  mapQuery: 'Fernanda Beauty Yaoundé',
  description:
    'Salon de coiffure et de beauté à Yaoundé — coiffure, ongles et soins du visage dans un cadre moderne et élégant.',
} as const;

export const socials: SocialLinks = {
  instagram: null, // ex. : 'https://instagram.com/…'
  facebook: null, // ex. : 'https://facebook.com/…'
  tiktok: null, // ex. : 'https://tiktok.com/@…'
};

export const hours: DayHours[] = [
  { day: 1, label: 'Lundi', opens: '09:00', closes: '19:00' },
  { day: 2, label: 'Mardi', opens: '09:00', closes: '19:00' },
  { day: 3, label: 'Mercredi', opens: '09:00', closes: '19:00' },
  { day: 4, label: 'Jeudi', opens: '09:00', closes: '19:00' },
  { day: 5, label: 'Vendredi', opens: '09:00', closes: '19:00' },
  { day: 6, label: 'Samedi', opens: '09:00', closes: '19:00' },
  { day: 0, label: 'Dimanche', opens: null, closes: null },
];

// Used for the JSON-LD openingHoursSpecification.
export const openingHoursSpec: OpeningHoursSpec[] = [
  {
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '19:00',
  },
];

export const heroImage = {
  src: 'https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&w=1600',
  alt: 'Intérieur lumineux et élégant du salon de coiffure Fernanda Beauty',
};

export const services: Service[] = [
  // Coiffure
  {
    id: 'coupe',
    name: 'Coupe de cheveux',
    description: 'Une coupe adaptée à votre visage et à votre style, réalisée avec précision.',
    category: 'coiffure',
    price: null,
  },
  {
    id: 'brushing',
    name: 'Brushing',
    description: 'Un brushing lisse ou bouclé, durable et brillant, pour toutes les occasions.',
    category: 'coiffure',
    price: null,
  },
  {
    id: 'tresses',
    name: 'Tresses',
    description: 'Tresses classiques ou modernes, réalisées avec soin et sans tension.',
    category: 'coiffure',
    price: null,
  },
  {
    id: 'tissage',
    name: 'Tissage',
    description: 'Pose de tissage et de perruques, finitions naturelles et discrètes.',
    category: 'coiffure',
    price: null,
  },
  {
    id: 'coloration',
    name: 'Coloration',
    description: 'Colorations et nuances sur mesure, avec des produits respectueux du cheveu.',
    category: 'coiffure',
    price: null,
  },
  {
    id: 'soins-capillaires',
    name: 'Soins capillaires',
    description: 'Bains d’huile, masques et traitements profonds pour des cheveux nourris.',
    category: 'coiffure',
    price: null,
  },
  {
    id: 'coiffure-mariage',
    name: 'Coiffure de mariage',
    description: 'Une coiffure de mariée sur mesure, avec essai préalable et retouches le jour J.',
    category: 'coiffure',
    price: null,
  },
  // Ongles
  {
    id: 'manucure',
    name: 'Manucure',
    description: 'Soins des mains et des ongles, façonnage et finition impeccable.',
    category: 'ongles',
    price: null,
  },
  {
    id: 'pedicure',
    name: 'Pédicure',
    description: 'Soins complets des pieds dans un cadre relaxant et hygiénique.',
    category: 'ongles',
    price: null,
  },
  {
    id: 'pose-gel',
    name: 'Pose de gel',
    description: 'Pose de gel et nail art élégants, tenue longue durée.',
    category: 'ongles',
    price: null,
  },
  // Soins du visage
  {
    id: 'nettoyage-visage',
    name: 'Nettoyage de peau',
    description: 'Nettoyage en profondeur pour une peau fraîche et purifiée.',
    category: 'soins',
    price: null,
  },
  {
    id: 'soin-hydratant',
    name: 'Soin hydratant',
    description: 'Soin hydratant et repulpant adapté à votre type de peau.',
    category: 'soins',
    price: null,
  },
  {
    id: 'soin-eclat',
    name: 'Soin éclat',
    description: 'Rituel bonne mine pour illuminer le teint avant un événement.',
    category: 'soins',
    price: null,
  },
];

export const categoryLabels: Record<Service['category'], string> = {
  coiffure: 'Coiffure',
  ongles: 'Ongles',
  soins: 'Soins du visage',
};

export const gallery: GalleryImage[] = [
  {
    src: 'https://images.pexels.com/photos/36441633/pexels-photo-36441633.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Femme africaine en train de se faire tresser les cheveux au salon',
    category: 'coiffure',
  },
  {
    src: 'https://images.pexels.com/photos/3997384/pexels-photo-3997384.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Manucure rouge professionnelle réalisée dans un salon d’onglerie moderne',
    category: 'ongles',
  },
  {
    src: 'https://images.pexels.com/photos/37229301/pexels-photo-37229301.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Femme recevant un soin du visage masquant à la fois détente et hydratation',
    category: 'soins',
  },
  {
    src: 'https://images.pexels.com/photos/15576674/pexels-photo-15576674.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Gros plan sur des mains réalisant une tresse africaine',
    category: 'coiffure',
  },
  {
    src: 'https://images.pexels.com/photos/4677846/pexels-photo-4677846.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Manucure appliquant délicatement du vernis à ongles',
    category: 'ongles',
  },
  {
    src: 'https://images.pexels.com/photos/37240340/pexels-photo-37240340.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Massage du visage relaxant pendant un soin en institut',
    category: 'soins',
  },
  {
    src: 'https://images.pexels.com/photos/7951974/pexels-photo-7951974.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Coiffeuse coiffant une cliente devant le miroir du salon',
    category: 'coiffure',
  },
  {
    src: 'https://images.pexels.com/photos/3997391/pexels-photo-3997391.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Pose de gel sur ongles réalisée avec des gants noirs',
    category: 'ongles',
  },
  {
    src: 'https://images.pexels.com/photos/11898946/pexels-photo-11898946.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Femme détendue pendant un soin du visage avec serviette',
    category: 'soins',
  },
];

export const testimonials: Testimonial[] = [
  {
    author: 'Cliente du salon',
    text: 'Avis à ajouter — remplacez par de vrais avis du salon.',
    rating: 5,
  },
  {
    author: 'Cliente du salon',
    text: 'Avis à ajouter — remplacez par de vrais avis du salon.',
    rating: 5,
  },
  {
    author: 'Cliente du salon',
    text: 'Avis à ajouter — remplacez par de vrais avis du salon.',
    rating: 5,
  },
];

export const bookingSteps = [
  {
    title: 'Choisissez votre soin',
    description:
      'Parcourez nos prestations de coiffure, d’ongles ou de soins du visage et sélectionnez ce qui vous fait envie.',
  },
  {
    title: 'Écrivez-nous sur WhatsApp',
    description:
      'Réservez en un message via le formulaire ou le bouton WhatsApp : nous vous répondons rapidement pendant les horaires d’ouverture.',
  },
  {
    title: 'Venez vous faire chouchouter',
    description:
      'Poussez la porte du salon à l’heure convenue, et laissez notre équipe prendre soin de vous.',
  },
];

export const whyUs = [
  {
    title: 'Un cadre moderne et propre',
    description:
      'Des espaces lumineux, climatisés et soigneusement entretenus pour votre confort.',
  },
  {
    title: 'Une équipe qualifiée',
    description:
      'Des professionnelles expérimentées, formées aux techniques actuelles de coiffure et de beauté.',
  },
  {
    title: 'Un accueil chaleureux',
    description:
      'Un sourire, un conseil, un café : chez Fernanda Beauty, chaque cliente est une invitée.',
  },
  {
    title: 'Des produits sélectionnés',
    description:
      'Nous choisissons des produits de qualité, respectueux des cheveux et de la peau.',
  },
];

export const experienceBlock = {
  title: 'Une expérience pensée pour votre confort',
  description:
    'De l’accueil à la touche finale, chaque détail compte : boisson fraîche, siège confortable, discrétion et conseils personnalisés. Notre mission est simple — que vous repartiez plus belle et plus détendue que vous n’êtes arrivée.',
};
