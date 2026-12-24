import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATALOG } from '../data/catalog';
import { ProductImage } from './ProductImage';

export const SearchDialog: React.FC = () => {
  const { isSearchOpen, closeSearch, navigate } = useStore();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setActiveIndex(-1);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, closeSearch]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATALOG.slice(0, 6);
    return CATALOG.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && matches.length) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % matches.length);
    } else if (e.key === 'ArrowUp' && matches.length) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (e.key === 'Enter' && activeIndex >= 0 && matches[activeIndex]) {
      e.preventDefault();
      navigate({ page: 'product', id: matches[activeIndex].id });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-[2px] pt-16 px-4"
      onClick={closeSearch}
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-dialog-title"
    >
      <div
        className="w-full max-w-2xl rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-6 border-b border-light-outline-variant flex items-center gap-3">
          <Search className="w-[20px] h-[20px] text-light-on-surface-variant shrink-0" aria-hidden="true" />
          <h2 id="search-dialog-title" className="sr-only">
            Search Footwear Catalog
          </h2>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search by model, category, or material (e.g. Vectra, Nubuck, Boots)..."
            aria-label="Search footwear catalog"
            className="flex-1 min-h-[44px] bg-transparent border-0 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-light-outline-variant text-light-on-surface hover:border-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <div role="listbox" aria-label="Search results" className="max-h-[420px] overflow-y-auto p-4 flex flex-col gap-2">
          {matches.length === 0 ? (
            <div className="py-8 text-center flex flex-col items-center gap-2">
              <p className="font-body text-body-md text-light-on-surface-variant">
                No pairs found for &ldquo;{query.trim()}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                className="font-label text-label-md text-light-primary underline cursor-pointer"
              >
                Browse all 16 pairs
              </button>
            </div>
          ) : (
            matches.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                onClick={() => navigate({ page: 'product', id: p.id })}
                className={`w-full text-left flex items-center justify-between gap-4 p-2.5 rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container ${
                  idx === activeIndex
                    ? 'border-light-primary bg-light-surface-container-low'
                    : 'border-transparent hover:bg-light-surface-container-low'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ProductImage
                    src={p.img}
                    alt={p.name}
                    className="w-12 h-12 rounded-sm object-cover bg-light-surface-container-low shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-headline text-title-md text-light-on-surface truncate">{p.name}</p>
                    <p className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                      {p.category} · {p.brand}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">${p.price}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
