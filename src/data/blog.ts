import type { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: '5 signes qui indiquent que vos amortisseurs sont usés',
    excerpt: "Des freinages prolongés, une tenue de route dégradée... Apprenez à reconnaître les symptômes avant qu'il ne soit trop tard.",
    category: 'ENTRETIEN',
    image: '/images/blog-entretien.jpg',
  },
  {
    id: 2,
    title: 'Préparer votre voiture pour l\'hiver au Maroc',
    excerpt: "Du niveau de l'antigel à la pression des pneus : notre check-list complète pour rouler en toute sécurité pendant les mois froids.",
    category: 'CONSEILS',
    image: '/images/blog-hiver.jpg',
  },
  {
    id: 3,
    title: 'Comment choisir la bonne batterie pour votre voiture ?',
    excerpt: "Capacité, dimensions, puissance de démarrage... Tout ce que vous devez savoir pour ne plus vous tromper lors de l'achat de votre batterie.",
    category: 'BATTERIE',
    image: '/images/blog-batterie.jpg',
  },
];
