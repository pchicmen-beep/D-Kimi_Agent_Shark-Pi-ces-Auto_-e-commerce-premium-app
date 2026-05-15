export interface Product {
  id: number;
  brand: string;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: 'promo' | 'new';
  category: string;
}

export interface Category {
  id: number;
  name: string;
  count: number;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
