export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  manufacturer: string;
  stock: number;
  description: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
}
