export type ProductCategory = 'Sneakers' | 'Running' | 'Boots' | 'Casual';
export type ProductCollection = 'Atelier' | 'Core';
export type PriceRangeFilter = 'all' | 'under250' | '250to350' | 'over350';
export type AvailabilityFilter = 'all' | 'new' | 'sale';
export type SortOption = 'newest' | 'price-asc' | 'price-desc';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  category: ProductCategory;
  collection: ProductCollection;
  price: number;
  isNew: boolean;
  isSale: boolean;
  colors: ColorOption[];
  img: string;
  imgAlt: string;
  imgThird: string;
  materials: string;
  description: string;
  sizes: Record<number, number>;
}

export interface CartItem {
  id: string;
  color: string;
  size: number;
  qty: number;
}

export interface ShopFilters {
  categories: ProductCategory[];
  sizes: number[];
  colors: string[];
  price: PriceRangeFilter;
  availability: AvailabilityFilter;
  collection: 'all' | ProductCollection;
  sort: SortOption;
}

export interface CheckoutFormState {
  email: string;
  first: string;
  last: string;
  phone: string;
  addr: string;
  city: string;
  zip: string;
}

export type RouteView =
  | { page: 'home'; anchor?: string }
  | { page: 'shop'; category?: ProductCategory; collection?: ProductCollection; sort?: SortOption }
  | { page: 'product'; id: string }
  | { page: 'wishlist' }
  | { page: 'checkout' }
  | { page: 'support' };
