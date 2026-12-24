import React from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist, navigate } = useStore();
  const isFav = wishlist.includes(product.id);

  return (
    <article className="group relative rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3 sm:p-4 flex flex-col justify-between gap-3 transition-colors duration-150 hover:border-light-on-surface h-full">
      <div className="relative aspect-square rounded-sm bg-light-surface-container-low overflow-hidden">
        <button
          type="button"
          onClick={() => navigate({ page: 'product', id: product.id })}
          aria-label={`View ${product.name}`}
          className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container cursor-pointer text-left"
        >
          <ProductImage
            src={product.img}
            alt={product.name}
            className="w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-0"
          />
          <ProductImage
            src={product.imgAlt}
            alt={`${product.name} alternate angle`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
        </button>

        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 pointer-events-none">
          {product.isNew && (
            <span className="px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-sm uppercase">
              New
            </span>
          )}
          {!product.isNew && product.isSale && (
            <span className="px-2 py-0.5 rounded-full bg-light-tertiary text-light-on-tertiary font-mono text-mono-sm uppercase">
              Sale
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isFav ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={isFav}
          className="absolute top-2 right-2 inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-light-surface/90 border border-light-outline-variant text-light-on-surface hover:border-light-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container cursor-pointer"
        >
          <Heart
            className={`w-[18px] h-[18px] ${isFav ? 'fill-light-primary text-light-primary' : 'text-light-on-surface'}`}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>
      </div>

      <button
        type="button"
        onClick={() => navigate({ page: 'product', id: product.id })}
        className="flex flex-col gap-1.5 flex-1 justify-between text-left focus-visible:outline-none cursor-pointer"
      >
        <div>
          <p className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
            {product.category} · {product.id}
          </p>
          <h3 className="font-headline text-headline-sm text-light-on-surface mt-0.5">{product.name}</h3>
        </div>
        <div className="flex items-center justify-between gap-2 pt-2 w-full">
          <div className="flex items-center gap-1.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3.5 h-3.5 rounded-full border border-light-outline-variant shrink-0"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          <span className="font-mono text-mono-md text-light-on-surface tabular-nums">${product.price}</span>
        </div>
      </button>
    </article>
  );
};
