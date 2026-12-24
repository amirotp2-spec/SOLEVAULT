import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATALOG } from '../data/catalog';
import { ProductImage } from './ProductImage';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    cart,
    cartSubtotal,
    cartShipping,
    cartTotal,
    updateCartQty,
    removeFromCart,
    navigate,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      onClick={closeCart}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="h-full w-full max-w-md border-l border-light-outline-variant bg-light-surface text-light-on-surface flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant shrink-0">
          <h2 id="cart-drawer-title" className="font-headline text-headline-sm text-light-on-surface">
            Shopping Bag
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-light-outline-variant text-light-on-surface hover:border-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {cart.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center gap-4">
              <ShoppingBag className="w-10 h-10 text-light-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
              <p className="font-headline text-headline-sm text-light-on-surface">Your shopping bag is empty</p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                Select a pair and EU size from our collection to begin.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="min-h-[44px] px-6 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:border-light-on-surface cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item, idx) => {
              const product = CATALOG.find((p) => p.id === item.id);
              if (!product) return null;
              return (
                <div
                  key={`${item.id}-${item.color}-${item.size}`}
                  className="flex gap-4 p-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest"
                >
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', id: product.id })}
                    className="w-20 h-20 rounded-sm overflow-hidden bg-light-surface-container-low shrink-0 cursor-pointer"
                  >
                    <ProductImage src={product.img} alt={product.name} className="w-full h-full object-cover" />
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => navigate({ page: 'product', id: product.id })}
                          className="font-headline text-title-md text-light-on-surface truncate hover:text-light-primary cursor-pointer block max-w-full text-left"
                        >
                          {product.name}
                        </button>
                        <p className="font-mono text-mono-sm text-light-on-surface-variant">
                          {item.color} · EU {item.size}
                        </p>
                      </div>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                        ${product.price * item.qty}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-light-outline-variant rounded-md">
                        <button
                          type="button"
                          onClick={() => updateCartQty(idx, -1)}
                          aria-label="Decrease quantity"
                          className="w-[36px] h-[36px] inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2.5 font-mono text-mono-sm tabular-nums">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(idx, 1)}
                          aria-label="Increase quantity"
                          className="w-[36px] h-[36px] inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(idx)}
                        className="min-h-[36px] px-2 font-label text-label-sm text-light-on-surface-variant hover:text-light-error underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <footer className="border-t border-light-outline-variant p-6 bg-light-surface-container-low flex flex-col gap-4 shrink-0">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">${cartSubtotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">Express Shipping</span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {cartShipping === 0 ? 'Complimentary' : `$${cartShipping}`}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                <span className="font-label text-label-lg text-light-on-surface">Estimated Total</span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">${cartTotal}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'checkout' })}
              className="inline-flex items-center justify-center min-h-[44px] w-full px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </footer>
        )}
      </div>
    </div>
  );
};
