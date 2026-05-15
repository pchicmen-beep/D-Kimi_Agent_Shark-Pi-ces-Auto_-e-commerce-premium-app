import type { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Youssef El Amrani',
    role: 'Casablanca — Renault Clio 4',
    quote: "J'ai commandé des plaquettes de frein et un filtre à huile pour ma Clio 4. Livraison en 36h à Casablanca, pièces parfaitement emballées et identiques à l'origine. Service client au top !",
    avatar: '/images/client-youssef.jpg',
    rating: 5,
  },
  {
    id: 2,
    name: 'Fatima Benali',
    role: 'Rabat — Peugeot 308',
    quote: "Enfin un site marocain sérieux pour les pièces auto ! J'ai pu trouver ma batterie Varta à 30% moins cher que le concessionnaire. Le guide de compatibilité m'a évité une erreur.",
    avatar: '/images/client-fatima.jpg',
    rating: 5,
  },
  {
    id: 3,
    name: 'Omar Idrissi',
    role: 'Marrakech — Garage Pro',
    quote: "Je suis mécanicien et je commande régulièrement chez Shark Pièces Auto pour mon garage. Qualité constante, livraison fiable, et les prix sont imbattables. Mon fournisseur principal désormais.",
    avatar: '/images/client-omar.jpg',
    rating: 4,
  },
];
