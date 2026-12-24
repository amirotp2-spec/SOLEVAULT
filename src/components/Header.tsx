import React from 'react';
import { Heart, Search, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const { route, navigate, wishlist, cartCount, openSearch, openCart } = useStore();

  const isShop = route.page === 'shop';
  const isWishlist = route.page === 'wishlist';

  return (
    <>
      {/* Slim Announcement Bar */}
      <div className="bg-light-inverse-surface text-light-inverse-on-surface px-4 py-2 text-center border-b border-light-outline-variant">
        <p className="font-mono text-mono-sm tracking-wide">
          COMPLIMENTARY EXPRESS SHIPPING ON ORDERS OVER $250 · EU SIZING 37–46
        </p>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-10">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="font-headline text-headline-sm tracking-tight text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container rounded-sm px-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              SOLEVAULT
            </button>
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                aria-current={isShop ? 'page' : undefined}
                className={`min-h-[44px] inline-flex items-center font-label text-label-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container rounded-sm px-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  isShop
                    ? 'text-light-primary underline underline-offset-4'
                    : 'text-light-on-surface hover:text-light-primary'
                }`}
              >
                Shop
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'home', anchor: 'collections' })}
                className="min-h-[44px] inline-flex items-center font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container rounded-sm px-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Collections
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open search"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 rounded-md border border-transparent hover:border-light-outline-variant text-light-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container gap-2 whitespace-nowrap cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
              <span className="hidden sm:inline font-label text-label-md">Search</span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'wishlist' })}
              aria-current={isWishlist ? 'page' : undefined}
              aria-label="Wishlist"
              className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 rounded-md border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container gap-1.5 whitespace-nowrap cursor-pointer ${
                isWishlist
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent hover:border-light-outline-variant text-light-on-surface'
              }`}
            >
              <Heart
                className={`w-[18px] h-[18px] ${isWishlist ? 'fill-light-primary text-light-primary' : ''}`}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                {wishlist.length}
              </span>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping bag"
              className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] px-4 rounded-md bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-md transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.8} aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              <span className="font-mono text-mono-sm tabular-nums">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
