import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/catalog';

export const Footer: React.FC = () => {
  const { navigate, openSizeGuide } = useStore();
  const [policyMessage, setPolicyMessage] = useState<string | null>(null);

  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-headline text-headline-sm text-light-on-surface">SOLEVAULT</span>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">
            Independent luxury footwear boutique. Technical craft, warm minimalism, and small-batch silhouettes.
          </p>
        </div>

        <div className="flex flex-col items-start gap-1.5">
          <span className="font-mono text-mono-sm text-light-on-surface uppercase mb-1">Catalog</span>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => navigate({ page: 'shop', category })}
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface py-1 cursor-pointer transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-start gap-1.5">
          <span className="font-mono text-mono-sm text-light-on-surface uppercase mb-1">Client Support</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'support' })}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface py-1 cursor-pointer transition-colors"
          >
            Contact Support
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface py-1 cursor-pointer transition-colors"
          >
            Shipping &amp; Delivery
          </button>
          <button
            type="button"
            onClick={openSizeGuide}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface py-1 cursor-pointer transition-colors"
          >
            EU Size Guide
          </button>
          <button
            type="button"
            onClick={() => navigate({ page: 'wishlist' })}
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface py-1 cursor-pointer transition-colors"
          >
            Saved Wishlist
          </button>
        </div>

        <div className="flex flex-col items-start gap-1.5">
          <span className="font-mono text-mono-sm text-light-on-surface uppercase mb-1">Policies</span>
          <button
            type="button"
            onClick={() =>
              setPolicyMessage('Privacy Policy: Demo storefront stores bag, wishlist, and checkout draft strictly in local browser storage.')
            }
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface py-1 cursor-pointer transition-colors"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() =>
              setPolicyMessage('Terms of Sale: This interactive storefront uses a local demo checkout. No live transactions occur.')
            }
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface py-1 cursor-pointer transition-colors"
          >
            Terms of Sale
          </button>
          <button
            type="button"
            onClick={() =>
              setPolicyMessage('30-Day Returns: Unworn pairs may be returned within 30 days in their original SOLEVAULT packaging.')
            }
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface py-1 cursor-pointer transition-colors"
          >
            30-Day Returns
          </button>
        </div>
      </div>

      {policyMessage && (
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 flex items-center justify-between gap-4">
            <p className="font-body text-body-sm text-light-on-surface-variant">{policyMessage}</p>
            <button
              type="button"
              onClick={() => setPolicyMessage(null)}
              className="font-label text-label-sm text-light-primary hover:underline shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <div className="border-t border-light-outline-variant py-4 px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-mono-sm text-light-on-surface-variant">© 2026 SOLEVAULT BOUTIQUE · PROTOTYPE</span>
        <span className="font-mono text-mono-sm text-light-on-surface-variant">ALL PRICES USD</span>
      </div>
    </footer>
  );
};
