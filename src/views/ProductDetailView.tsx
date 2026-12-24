import React, { useEffect, useState } from 'react';
import { ArrowLeft, ChevronDown, Heart, Ruler, ShoppingBag, ZoomIn, ZoomOut } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATALOG, EU_SIZES } from '../data/catalog';
import { ProductImage } from '../components/ProductImage';

interface ProductDetailViewProps {
  productId: string;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ productId }) => {
  const { navigate, wishlist, toggleWishlist, addToCart, openSizeGuide } = useStore();
  const product = CATALOG.find((p) => p.id === productId) || CATALOG[0];

  const thumbs = [product.img, product.imgAlt, product.imgThird];
  const [activeImage, setActiveImage] = useState(thumbs[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setActiveImage(product.img);
    setSelectedColor(product.colors[0].name);
    setSelectedSize(null);
    setSizeError(false);
    setZoomed(false);
  }, [product]);

  const isFav = wishlist.includes(product.id);
  const related = CATALOG.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToBag = () => {
    if (selectedSize === null) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product.id, selectedColor, selectedSize);
  };

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10 pb-24 lg:pb-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant">
        <button
          type="button"
          onClick={() => navigate({ page: 'shop' })}
          className="inline-flex items-center gap-1 min-h-[44px] hover:text-light-on-surface underline underline-offset-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
          <span>Back to Shop</span>
        </button>
        <span aria-hidden="true">/</span>
        <span>{product.category}</span>
        <span aria-hidden="true">/</span>
        <span className="text-light-on-surface">{product.id}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative rounded-md border border-light-outline-variant bg-light-surface-container-low overflow-hidden aspect-square">
            <ProductImage
              src={activeImage}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-200 origin-center ${
                zoomed ? 'scale-[1.65]' : 'scale-100'
              }`}
            />
            <button
              type="button"
              aria-pressed={zoomed}
              aria-label="Toggle product image zoom"
              onClick={() => setZoomed((z) => !z)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-md border border-light-outline-variant bg-light-surface/95 text-light-on-surface font-label text-label-md hover:border-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container cursor-pointer"
            >
              {zoomed ? (
                <ZoomOut className="w-[17px] h-[17px]" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <ZoomIn className="w-[17px] h-[17px]" strokeWidth={1.8} aria-hidden="true" />
              )}
              <span>{zoomed ? 'Reset Zoom' : 'Zoom'}</span>
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {thumbs.map((src, idx) => {
              const active = activeImage === src;
              return (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveImage(src);
                    setZoomed(false);
                  }}
                  aria-label={`View angle ${idx + 1}`}
                  className={`aspect-square rounded-md border bg-light-surface-container-low overflow-hidden cursor-pointer ${
                    active
                      ? 'border-light-primary ring-2 ring-light-primary-container'
                      : 'border-light-outline-variant hover:border-light-on-surface'
                  }`}
                >
                  <ProductImage
                    src={src}
                    alt={`${product.name} angle ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Details & Purchase Controls */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2 border-b border-light-outline-variant pb-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm text-light-primary uppercase">
                {product.brand.toUpperCase()} · {product.id}
              </span>
              <button
                type="button"
                aria-label={isFav ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                aria-pressed={isFav}
                onClick={() => toggleWishlist(product.id)}
                className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-md border border-light-outline-variant hover:border-light-on-surface cursor-pointer"
              >
                <Heart
                  className={`w-[19px] h-[19px] ${isFav ? 'fill-light-primary text-light-primary' : 'text-light-on-surface'}`}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </button>
            </div>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
              {product.name}
            </h1>
            <p className="font-mono text-headline-md text-light-on-surface tabular-nums mt-1">${product.price}</p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty mt-2">
              {product.description}
            </p>
          </div>

          {/* Color Swatches */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-on-surface uppercase">Colorway</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">{selectedColor}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {product.colors.map((c) => {
                const active = c.name === selectedColor;
                return (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={`Select color ${c.name}`}
                    aria-pressed={active}
                    onClick={() => setSelectedColor(c.name)}
                    className={`w-[44px] h-[44px] rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors ${
                      active ? 'border-light-primary' : 'border-light-outline-variant hover:border-light-on-surface'
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-full border border-light-outline-variant"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* EU Size Selector */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-on-surface uppercase">Select EU Size</span>
              <button
                type="button"
                onClick={openSizeGuide}
                className="min-h-[44px] inline-flex items-center gap-1.5 font-label text-label-md text-light-primary underline underline-offset-4 cursor-pointer"
              >
                <Ruler className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {EU_SIZES.map((sz) => {
                const stock = product.sizes[sz] || 0;
                const disabled = stock === 0;
                const active = sz === selectedSize;
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={disabled}
                    aria-disabled={disabled}
                    title={disabled ? 'Out of stock' : `${stock} pairs available`}
                    onClick={() => {
                      setSelectedSize(sz);
                      setSizeError(false);
                    }}
                    className={`min-h-[44px] rounded-md border font-mono text-mono-sm transition-colors ${
                      disabled
                        ? 'border-light-outline-variant bg-light-surface-container text-light-outline line-through opacity-50 cursor-not-allowed'
                        : active
                          ? 'border-light-primary bg-light-primary text-light-on-primary cursor-pointer'
                          : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-on-surface cursor-pointer'
                    }`}
                  >
                    EU {sz}
                  </button>
                );
              })}
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant" role="status">
              {selectedSize !== null
                ? `Selected EU ${selectedSize} (${product.sizes[selectedSize]} ${
                    product.sizes[selectedSize] === 1 ? 'pair' : 'pairs'
                  } in studio stock).`
                : 'Disabled sizes are currently out of stock. Select an available EU size to add to bag.'}
            </p>
          </div>

          {/* Add to Bag */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleAddToBag}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-6 py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
              <span>Add to Bag</span>
            </button>
            {sizeError && (
              <p className="font-body text-body-sm text-light-error" role="alert">
                Please select an available EU size before adding to your bag.
              </p>
            )}
          </div>

          {/* Accordions */}
          <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
            <details open className="py-4 group">
              <summary className="flex items-center justify-between cursor-pointer font-label text-label-lg text-light-on-surface list-none min-h-[44px]">
                <span>Materials &amp; Construction</span>
                <ChevronDown className="w-5 h-5 text-light-on-surface-variant transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant pt-2">{product.materials}</p>
            </details>
            <details className="py-4 group">
              <summary className="flex items-center justify-between cursor-pointer font-label text-label-lg text-light-on-surface list-none min-h-[44px]">
                <span>Care Instructions</span>
                <ChevronDown className="w-5 h-5 text-light-on-surface-variant transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant pt-2">
                Wipe clean with a damp cloth. Condition full-grain leather seasonally with neutral balm; brush suede
                gently with a soft crepe brush. Store with cedar shoe trees away from direct heat.
              </p>
            </details>
            <details className="py-4 group">
              <summary className="flex items-center justify-between cursor-pointer font-label text-label-lg text-light-on-surface list-none min-h-[44px]">
                <span>Delivery &amp; Returns</span>
                <ChevronDown className="w-5 h-5 text-light-on-surface-variant transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant pt-2">
                Complimentary express courier shipping on orders over $250 ($18 flat rate under $250). Unworn pairs may
                be returned within 30 days in original packaging.
              </p>
            </details>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 pt-12 border-t border-light-outline-variant">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mb-6">
          Related Silhouettes
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-stretch">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate({ page: 'product', id: item.id })}
              className="text-left rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3 flex flex-col justify-between gap-2 hover:border-light-on-surface transition-colors cursor-pointer"
            >
              <div className="aspect-square rounded-sm bg-light-surface-container-low overflow-hidden w-full">
                <ProductImage src={item.img} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="w-full">
                <p className="font-mono text-mono-sm text-light-on-surface-variant uppercase">{item.category}</p>
                <h3 className="font-headline text-headline-sm text-light-on-surface">{item.name}</h3>
              </div>
              <span className="font-mono text-mono-md tabular-nums">${item.price}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Sticky Mobile Purchase Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface border-t border-light-outline-variant px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-headline text-title-md text-light-on-surface truncate">{product.name}</p>
          <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">${product.price}</p>
        </div>
        <button
          type="button"
          onClick={handleAddToBag}
          className="min-h-[44px] px-5 rounded-md bg-light-primary text-light-on-primary font-label text-label-md shrink-0 cursor-pointer"
        >
          Add to Bag
        </button>
      </div>
    </main>
  );
};
