export type ID = string;

export interface ProductImage {
  id: ID;
  url: string;
  alt: string;
}

export interface Product {
  id: ID;
  title: string;
  description: string;
  price: number;
  condition: 'new' | 'used';
  images: ProductImage[];
  stock: number;
  category: string;
}

export interface Address {
  street: string;
  number: string;
  city: string;
  province: string;
  country: string;
  postalCode: string;
}

export interface User {
  id: ID;
  name: string;
  email: string;
  addresses: Address[];
}

export interface CartItem {
  productId: ID;
  title: string;
  price: number;
  qty: number;
}

export interface ShipmentQuote {
  carrier: 'CorreoArgentino';
  cost: number;
  etaDays: number;
}

export type PaymentMethod = 'MercadoPago' | 'Transferencia';

export interface PaymentIntent {
  id: ID;
  method: PaymentMethod;
  status: 'created' | 'approved' | 'rejected';
  redirectUrl?: string;
}

export interface OrderTracking {
  checkpoint: string;
  date: string;
}

export interface Order {
  id: ID;
  userId: ID;
  items: CartItem[];
  address: Address;
  total: number;
  payment: PaymentIntent;
  status: 'created' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  tracking?: OrderTracking[];
}

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  condition?: 'new' | 'used';
  sort?: 'priceAsc' | 'priceDesc' | 'titleAsc';
  search?: string;
  limit?: number;
  offset?: number;
}

export type ToastSeverity = 'success' | 'error' | 'info' | 'warning';

export interface ToastState {
  open: boolean;
  message: string;
  severity: ToastSeverity;
}
