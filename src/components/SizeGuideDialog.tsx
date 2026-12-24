import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SIZE_GUIDE_ROWS } from '../data/catalog';

export const SizeGuideDialog: React.FC = () => {
  const { isSizeGuideOpen, closeSizeGuide } = useStore();

  useEffect(() => {
    if (!isSizeGuideOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSizeGuide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSizeGuideOpen, closeSizeGuide]);

  if (!isSizeGuideOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      onClick={closeSizeGuide}
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <div
        className="w-full max-w-lg rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface p-6 flex flex-col gap-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
          <h2 id="size-guide-title" className="font-headline text-headline-sm">
            EU Footwear Size Guide
          </h2>
          <button
            type="button"
            onClick={closeSizeGuide}
            aria-label="Close size guide"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-md border border-light-outline-variant hover:border-light-on-surface cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
        <table className="w-full text-left font-mono text-mono-sm tabular-nums">
          <thead>
            <tr className="border-b border-light-outline-variant text-light-on-surface-variant">
              <th className="py-2 font-medium">EU</th>
              <th className="py-2 font-medium">US Men</th>
              <th className="py-2 font-medium">US Women</th>
              <th className="py-2 font-medium">Foot (cm)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant">
            {SIZE_GUIDE_ROWS.map((row) => (
              <tr key={row.eu}>
                <td className="py-2.5">{row.eu}</td>
                <td className="py-2.5">{row.usMen}</td>
                <td className="py-2.5">{row.usWomen}</td>
                <td className="py-2.5">{row.cm}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
