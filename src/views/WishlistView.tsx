import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATALOG } from '../data/catalog';
import { ProductImage } from '../components/ProductImage';

const QUICK_SIZES = [39, 40, 41, 42, 43];

export const WishlistView: React.FC = () => {
  const { wishlist, removeFromWishlist, addToCart, navigate } = useStore();
  const [sizeSelections, setSizeSelections] = useState<Record<string, number>>({});

  const items = wishlist
    .map((id) => CATALOG.find((p) => p.id === id))
    .filter((p): p is (typeof CATALOG)[number] => Boolean(p));

  const getSelectedSize = (id: string) => sizeSelections[id] ?? 42;

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
        <div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">SAVED ARCHIVE</span>
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
            Your Wishlist
          </h1>
        </div>
        <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
          {items.length} saved {items.length === 1 ? 'pair' : 'pairs'}
        </p>
      </div>

      {items.length === 0 ? (
        <div className="my-12 py-16 px-6 rounded-md border border-light-outline-variant bg-light-surface-container-low text-center flex flex-col items-center gap-4">
          <Heart className="w-10 h-10 text-light-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
          <h2 className="font-headline text-headline-md text-light-on-surface">Your wishlist is empty</h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Tap the heart icon on any silhouette to save pairs here for quick comparison and sizing.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
          >
            Explore Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 items-stretch">
          {items.map((p) => {
            const selectedSize = getSelectedSize(p.id);
            return (
              <article
                key={p.id}
                className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col justify-between gap-4"
              >
                <button
                  type="button"
                  onClick={() => navigate({ page: 'product', id: p.id })}
                  className="block text-left w-full cursor-pointer"
                >
                  <div className="aspect-square rounded-sm bg-light-surface-container-low overflow-hidden flex items-center justify-center">
                    <ProductImage src={p.img} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                        {p.category} · {p.id}
                      </p>
                      <h2 className="font-headline text-headline-sm text-light-on-surface mt-0.5">{p.name}</h2>
                    </div>
                    <span className="font-mono text-mono-md tabular-nums">${p.price}</span>
                  </div>
                </button>

                <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant">
                  <label className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">EU Size</span>
                    <select
                      value={selectedSize}
                      onChange={(e) =>
                        setSizeSelections((prev) => ({ ...prev, [p.id]: Number(e.target.value) }))
                      }
                      className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 font-mono text-mono-sm cursor-pointer"
                    >
                      {QUICK_SIZES.map((sz) => (
                        <option key={sz} value={sz}>
                          EU {sz}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(p.id, p.colors[0].name, selectedSize)}
                      className="flex-1 min-h-[44px] px-4 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
                    >
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromWishlist(p.id)}
                      aria-label={`Remove ${p.name} from wishlist`}
                      className="min-h-[44px] px-4 rounded-md border border-light-outline-variant text-light-on-surface font-label text-label-md hover:border-light-on-surface transition-colors cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
};
