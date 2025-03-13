export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'men' | 'women' | 'kids' | 'daily';
  image: string;
  rating: number;
  reviews: number;
} 