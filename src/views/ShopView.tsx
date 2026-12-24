import React, { useEffect, useMemo, useState } from 'react';
import { FilterX, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATALOG, CATEGORIES, EU_SIZES, FILTER_COLORS } from '../data/catalog';
import { AvailabilityFilter, PriceRangeFilter, ProductCategory, SortOption } from '../types';
import { ProductCard } from '../components/ProductCard';

interface FilterControlsProps {
  scopeId: string;
}

const FilterControls: React.FC<FilterControlsProps> = ({ scopeId }) => {
  const { filters, setFilters } = useStore();

  const toggleCategory = (category: ProductCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  const toggleSize = (size: number) => {
    setFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size) ? prev.sizes.filter((s) => s !== size) : [...prev.sizes, size],
    }));
  };

  const toggleColor = (color: string) => {
    setFilters((prev) => ({
      ...prev,
      colors: prev.colors.includes(color) ? prev.colors.filter((c) => c !== color) : [...prev.colors, color],
    }));
  };

  const priceOptions: { value: PriceRangeFilter; label: string }[] = [
    { value: 'all', label: 'All Prices' },
    { value: 'under250', label: 'Under $250' },
    { value: '250to350', label: '$250 – $350' },
    { value: 'over350', label: '$350+' },
  ];

  const availabilityOptions: { value: AvailabilityFilter; label: string }[] = [
    { value: 'all', label: 'All Silhouettes' },
    { value: 'new', label: 'New Arrivals' },
    { value: 'sale', label: 'On Sale' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 border-b border-light-outline-variant pb-5">
        <h3 className="font-mono text-mono-sm text-light-on-surface uppercase">Category</h3>
        <div className="flex flex-col gap-2">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="inline-flex items-center gap-3 min-h-[36px] cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={() => toggleCategory(cat)}
                className="w-4 h-4 rounded-sm border-light-outline-variant accent-light-primary focus:ring-light-primary-container"
              />
              <span className="font-body text-body-md text-light-on-surface">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-b border-light-outline-variant pb-5">
        <h3 className="font-mono text-mono-sm text-light-on-surface uppercase">EU Size</h3>
        <div className="grid grid-cols-5 gap-2">
          {EU_SIZES.map((sz) => {
            const active = filters.sizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSize(sz)}
                className={`min-h-[44px] rounded-md border font-mono text-mono-sm transition-colors cursor-pointer ${
                  active
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-on-surface'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-b border-light-outline-variant pb-5">
        <h3 className="font-mono text-mono-sm text-light-on-surface uppercase">Color</h3>
        <div className="flex flex-col gap-2">
          {FILTER_COLORS.map((col) => (
            <label key={col} className="inline-flex items-center gap-3 min-h-[36px] cursor-pointer">
              <input
                type="checkbox"
                checked={filters.colors.includes(col)}
                onChange={() => toggleColor(col)}
                className="w-4 h-4 rounded-sm border-light-outline-variant accent-light-primary focus:ring-light-primary-container"
              />
              <span className="font-body text-body-md text-light-on-surface">{col}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-b border-light-outline-variant pb-5">
        <h3 className="font-mono text-mono-sm text-light-on-surface uppercase">Price Range</h3>
        <div className="flex flex-col gap-2">
          {priceOptions.map((opt) => (
            <label key={opt.value} className="inline-flex items-center gap-3 min-h-[36px] cursor-pointer">
              <input
                type="radio"
                name={`price-${scopeId}`}
                checked={filters.price === opt.value}
                onChange={() => setFilters((prev) => ({ ...prev, price: opt.value }))}
                className="w-4 h-4 border-light-outline-variant accent-light-primary focus:ring-light-primary-container"
              />
              <span className="font-body text-body-md text-light-on-surface">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-mono text-mono-sm text-light-on-surface uppercase">Availability</h3>
        <div className="flex flex-col gap-2">
          {availabilityOptions.map((opt) => (
            <label key={opt.value} className="inline-flex items-center gap-3 min-h-[36px] cursor-pointer">
              <input
                type="radio"
                name={`avail-${scopeId}`}
                checked={filters.availability === opt.value}
                onChange={() => setFilters((prev) => ({ ...prev, availability: opt.value }))}
                className="w-4 h-4 border-light-outline-variant accent-light-primary focus:ring-light-primary-container"
              />
              <span className="font-body text-body-md text-light-on-surface">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ShopView: React.FC = () => {
  const { filters, setFilters, resetFilters } = useStore();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileFiltersOpen]);

  const filteredProducts = useMemo(() => {
    const list = CATALOG.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (filters.collection !== 'all' && p.collection !== filters.collection) return false;
      if (filters.sizes.length && !filters.sizes.some((sz) => (p.sizes[sz] || 0) > 0)) return false;
      if (filters.colors.length && !p.colors.some((c) => filters.colors.includes(c.name))) return false;
      if (filters.price === 'under250' && p.price >= 250) return false;
      if (filters.price === '250to350' && (p.price < 250 || p.price > 350)) return false;
      if (filters.price === 'over350' && p.price <= 350) return false;
      if (filters.availability === 'new' && !p.isNew) return false;
      if (filters.availability === 'sale' && !p.isSale) return false;
      return true;
    });

    if (filters.sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (filters.sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
  }, [filters]);

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];
    filters.categories.forEach((c) =>
      chips.push({
        key: `cat-${c}`,
        label: c,
        onRemove: () => setFilters((prev) => ({ ...prev, categories: prev.categories.filter((x) => x !== c) })),
      })
    );
    if (filters.collection !== 'all') {
      chips.push({
        key: `col-${filters.collection}`,
        label: `Collection: ${filters.collection}`,
        onRemove: () => setFilters((prev) => ({ ...prev, collection: 'all' })),
      });
    }
    filters.sizes.forEach((s) =>
      chips.push({
        key: `sz-${s}`,
        label: `EU ${s}`,
        onRemove: () => setFilters((prev) => ({ ...prev, sizes: prev.sizes.filter((x) => x !== s) })),
      })
    );
    filters.colors.forEach((c) =>
      chips.push({
        key: `color-${c}`,
        label: c,
        onRemove: () => setFilters((prev) => ({ ...prev, colors: prev.colors.filter((x) => x !== c) })),
      })
    );
    if (filters.price !== 'all') {
      const priceMap: Record<string, string> = {
        under250: 'Under $250',
        '250to350': '$250 – $350',
        over350: '$350+',
      };
      chips.push({
        key: `price-${filters.price}`,
        label: `Price: ${priceMap[filters.price] || filters.price}`,
        onRemove: () => setFilters((prev) => ({ ...prev, price: 'all' })),
      });
    }
    if (filters.availability !== 'all') {
      chips.push({
        key: `avail-${filters.availability}`,
        label: filters.availability === 'new' ? 'New Arrivals' : 'On Sale',
        onRemove: () => setFilters((prev) => ({ ...prev, availability: 'all' })),
      });
    }
    return chips;
  }, [filters, setFilters]);

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Page Title & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
        <div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">ARCHIVE CATALOG</span>
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
            All Footwear
          </h1>
        </div>
        <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
          <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            Showing {filteredProducts.length} of {CATALOG.length} pairs
          </p>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 min-h-[44px] px-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container cursor-pointer"
          >
            <SlidersHorizontal className="w-[16px] h-[16px]" strokeWidth={1.8} aria-hidden="true" />
            <span>Filters</span>
          </button>
          <label className="inline-flex items-center gap-2">
            <span className="sr-only">Sort products</span>
            <select
              value={filters.sort}
              onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value as SortOption }))}
              className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-3 pr-8 py-2 font-label text-label-md text-light-on-surface focus:border-light-primary-container focus:ring-2 focus:ring-light-primary-container cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="py-4 flex flex-wrap items-center gap-2 border-b border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <span
                key={chip.key}
                className="inline-flex items-center gap-1.5 min-h-[40px] pl-4 pr-2 py-1 rounded-full border border-light-primary bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
              >
                <span>{chip.label}</span>
                <button
                  type="button"
                  onClick={chip.onRemove}
                  aria-label={`Remove ${chip.label} filter`}
                  className="inline-flex items-center justify-center w-[28px] h-[28px] rounded-full hover:bg-light-surface-container-lowest cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[40px] px-3 font-label text-label-md text-light-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container rounded-sm cursor-pointer"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
        <aside aria-label="Catalog filters" className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24">
            <FilterControls scopeId="desktop" />
          </div>
        </aside>

        <section aria-label="Product catalog" className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="py-16 px-6 rounded-md border border-light-outline-variant bg-light-surface-container-low text-center flex flex-col items-center gap-4">
              <FilterX className="w-10 h-10 text-light-on-surface-variant" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-light-on-surface">
                No pairs match your current filters
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Try removing a size, color, or price constraint to view more silhouettes.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] px-6 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-filter-title"
        >
          <div
            className="w-full max-h-[82vh] rounded-t-lg border-t border-light-outline-variant bg-light-surface text-light-on-surface flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="px-5 py-4 border-b border-light-outline-variant flex items-center justify-between shrink-0">
              <h2 id="mobile-filter-title" className="font-headline text-headline-sm text-light-on-surface">
                Filter Footwear
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-light-outline-variant cursor-pointer"
              >
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </header>
            <div className="p-5 overflow-y-auto">
              <FilterControls scopeId="mobile" />
            </div>
            <footer className="p-4 border-t border-light-outline-variant bg-light-surface-container-low flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] flex-1 rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface cursor-pointer"
              >
                Clear All
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="min-h-[44px] flex-1 rounded-md bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
              >
                Show Results ({filteredProducts.length})
              </button>
            </footer>
          </div>
        </div>
      )}
    </main>
  );
};
