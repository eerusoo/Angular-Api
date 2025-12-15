export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  active: boolean;
}

export interface ProductFilter {
  name: string;
  category: string;
  maxPrice: number | null;
  active: '' | 'true' | 'false';
}
