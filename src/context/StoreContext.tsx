import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  CartItem,
  CheckoutFormState,
  ProductCategory,
  ProductCollection,
  RouteView,
  ShopFilters,
  SortOption,
} from '../types';
import { CATALOG, EXPRESS_SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from '../data/catalog';

const DEFAULT_FILTERS: ShopFilters = {
  categories: [],
  sizes: [],
  colors: [],
  price: 'all',
  availability: 'all',
  collection: 'all',
  sort: 'newest',
};

const DEFAULT_CHECKOUT_FORM: CheckoutFormState = {
  email: '',
  first: '',
  last: '',
  phone: '',
  addr: '',
  city: '',
  zip: '',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

function parseHashToRoute(hash: string): RouteView {
  const clean = hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = clean.split('?');
  const params = new URLSearchParams(queryPart || '');

  if (pathPart === 'shop') {
    const cat = params.get('category') as ProductCategory | null;
    const col = params.get('collection') as ProductCollection | null;
    const sort = params.get('sort') as SortOption | null;
    return {
      page: 'shop',
      category: cat || undefined,
      collection: col || undefined,
      sort: sort || undefined,
    };
  }
  if (pathPart.startsWith('product/')) {
    const id = pathPart.replace('product/', '').trim();
    if (id) return { page: 'product', id };
  }
  if (pathPart === 'wishlist') return { page: 'wishlist' };
  if (pathPart === 'checkout') return { page: 'checkout' };
  if (pathPart === 'support') return { page: 'support' };
  if (pathPart === 'collections') return { page: 'home', anchor: 'collections' };
  return { page: 'home' };
}

function routeToHash(route: RouteView): string {
  switch (route.page) {
    case 'home':
      return route.anchor ? `#/${route.anchor}` : '#/';
    case 'shop': {
      const p = new URLSearchParams();
      if (route.category) p.set('category', route.category);
      if (route.collection) p.set('collection', route.collection);
      if (route.sort) p.set('sort', route.sort);
      const q = p.toString();
      return q ? `#/shop?${q}` : '#/shop';
    }
    case 'product':
      return `#/product/${route.id}`;
    case 'wishlist':
      return '#/wishlist';
    case 'checkout':
      return '#/checkout';
    case 'support':
      return '#/support';
  }
}

interface StoreContextValue {
  route: RouteView;
  navigate: (next: RouteView) => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  removeFromWishlist: (id: string) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartShipping: number;
  cartTotal: number;
  addToCart: (id: string, color: string, size: number) => void;
  updateCartQty: (index: number, delta: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  filters: ShopFilters;
  setFilters: React.Dispatch<React.SetStateAction<ShopFilters>>;
  resetFilters: () => void;
  checkoutForm: CheckoutFormState;
  updateCheckoutField: (field: keyof CheckoutFormState, value: string) => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isSizeGuideOpen: boolean;
  openSizeGuide: () => void;
  closeSizeGuide: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteView>(() => parseHashToRoute(window.location.hash));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>('solevault_wishlist', ['SV-001', 'SV-004'])
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>('solevault_cart', [{ id: 'SV-001', color: 'Chalk Ivory', size: 42, qty: 1 }])
  );
  const [filters, setFilters] = useState<ShopFilters>(() =>
    readStorage<ShopFilters>('solevault_shop_filters', DEFAULT_FILTERS)
  );
  const [checkoutForm, setCheckoutForm] = useState<CheckoutFormState>(() =>
    readStorage<CheckoutFormState>('solevault_checkout_form', DEFAULT_CHECKOUT_FORM)
  );

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Sync wishlist, cart, filters, checkout form to localStorage
  useEffect(() => writeStorage('solevault_wishlist', wishlist), [wishlist]);
  useEffect(() => writeStorage('solevault_cart', cart), [cart]);
  useEffect(() => writeStorage('solevault_shop_filters', filters), [filters]);
  useEffect(() => writeStorage('solevault_checkout_form', checkoutForm), [checkoutForm]);

  // Listen to browser hashchange for back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashToRoute(window.location.hash);
      setRoute(parsed);
      if (parsed.page === 'shop' && (parsed.category || parsed.collection || parsed.sort)) {
        setFilters((prev) => ({
          ...prev,
          categories: parsed.category ? [parsed.category] : prev.categories,
          collection: parsed.collection || prev.collection,
          sort: parsed.sort || prev.sort,
        }));
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: RouteView) => {
    setIsSearchOpen(false);
    setIsCartOpen(false);
    setIsSizeGuideOpen(false);

    if (next.page === 'shop') {
      if (next.category || next.collection || next.sort) {
        setFilters({
          ...DEFAULT_FILTERS,
          categories: next.category ? [next.category] : [],
          collection: next.collection || 'all',
          sort: next.sort || 'newest',
        });
      }
    }

    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(next);

    if (next.page === 'home' && next.anchor) {
      window.setTimeout(() => {
        document.getElementById(next.anchor!)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const removeFromWishlist = useCallback((id: string) => {
    setWishlist((prev) => prev.filter((x) => x !== id));
  }, []);

  const addToCart = useCallback((id: string, color: string, size: number) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === id && item.color === color && item.size === size);
      if (existingIdx >= 0) {
        return prev.map((item, idx) => (idx === existingIdx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { id, color, size, qty: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const updateCartQty = useCallback((index: number, delta: number) => {
    setCart((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const nextQty = target.qty + delta;
      if (nextQty <= 0) return prev.filter((_, i) => i !== index);
      return prev.map((item, i) => (i === index ? { ...item, qty: nextQty } : item));
    });
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const resetFilters = useCallback(() => {
    setFilters((prev) => ({
      ...DEFAULT_FILTERS,
      sort: prev.sort,
    }));
  }, []);

  const updateCheckoutField = useCallback((field: keyof CheckoutFormState, value: string) => {
    setCheckoutForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = CATALOG.find((p) => p.id === item.id);
        return sum + (product ? product.price * item.qty : 0);
      }, 0),
    [cart]
  );
  const cartShipping = useMemo(
    () => (cartSubtotal === 0 || cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : EXPRESS_SHIPPING_FEE),
    [cartSubtotal]
  );
  const cartTotal = useMemo(() => cartSubtotal + cartShipping, [cartSubtotal, cartShipping]);

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      wishlist,
      toggleWishlist,
      removeFromWishlist,
      cart,
      cartCount,
      cartSubtotal,
      cartShipping,
      cartTotal,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      filters,
      setFilters,
      resetFilters,
      checkoutForm,
      updateCheckoutField,
      isSearchOpen,
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      isSizeGuideOpen,
      openSizeGuide: () => setIsSizeGuideOpen(true),
      closeSizeGuide: () => setIsSizeGuideOpen(false),
    }),
    [
      route,
      navigate,
      wishlist,
      toggleWishlist,
      removeFromWishlist,
      cart,
      cartCount,
      cartSubtotal,
      cartShipping,
      cartTotal,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      filters,
      resetFilters,
      checkoutForm,
      updateCheckoutField,
      isSearchOpen,
      isCartOpen,
      isSizeGuideOpen,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
