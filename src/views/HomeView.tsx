import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATALOG, CATEGORIES, EDITORIAL_ATELIER_IMAGE, HERO_IMAGE } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';

export const HomeView: React.FC = () => {
  const { navigate } = useStore();
  const featured = CATALOG.slice(0, 8);

  return (
    <main className="flex-1">
      {/* Cinematic Hero */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low overflow-hidden aspect-[4/3]">
              <ProductImage
                src={HERO_IMAGE}
                alt="Solevault Vectra Low 01 in warm ivory leather and charcoal suede with electric cobalt heel tab"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <span className="font-mono text-mono-sm text-light-primary uppercase tracking-wider">
              AUTUMN / WINTER ARCHIVE · 16 SILHOUETTES
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Find Your Next Pair
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Independent small-batch footwear crafted in Italian full-grain calfskin, technical ripstop, and sculpted
              Vibram soles.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', sort: 'newest' })}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface cursor-pointer"
              >
                Shop New Arrivals
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 font-label text-label-lg text-light-on-surface underline underline-offset-4 decoration-light-outline-variant hover:decoration-light-primary hover:text-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container rounded-sm cursor-pointer"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-[17px] h-[17px]" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Category Strip */}
      <section
        aria-label="Footwear categories"
        className="border-y border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between gap-4 overflow-x-auto">
          <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0 uppercase">CATEGORIES</span>
          <div className="flex items-center gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => navigate({ page: 'shop', category })}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:border-light-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container shrink-0 cursor-pointer"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals 4-Column Product Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-mono-sm text-light-on-surface-variant uppercase">CURATED DROP 04</p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
              New Arrivals
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', sort: 'newest' })}
            className="min-h-[44px] inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container rounded-sm px-1 cursor-pointer"
          >
            <span>View All {CATALOG.length} Pairs</span>
            <ArrowRight className="w-[17px] h-[17px]" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-stretch">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Editorial Banner: Limited Collection */}
      <section id="collections" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 aspect-[16/9] bg-light-surface-container overflow-hidden">
            <ProductImage
              src={EDITORIAL_ATELIER_IMAGE}
              alt="Atelier Series 04 limited collection sneakers on a warm limestone bench"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-light-primary uppercase">
                LIMITED COLLECTION · 240 NUMBERED PAIRS
              </span>
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                Atelier Series 04
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Hand-lasted in northern Portugal using vegetable-tanned Italian nubuck, breathable technical mesh, and
                custom cobalt-tinted Vibram outsoles.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', collection: 'Atelier' })}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:border-light-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary-container cursor-pointer"
              >
                Explore Atelier Series
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
