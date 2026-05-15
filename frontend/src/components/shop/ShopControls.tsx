'use client';

import { useRouter } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { categoryLabels, cn } from '@/lib/utils';

const CATEGORIES = ['mehndi', 'barat', 'party-wear', 'formal', 'casual', 'lehenga-choli'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
];

type ShopControlsProps = {
  category: string;
  sort: string;
};

export default function ShopControls({ category, sort }: ShopControlsProps) {
  const router = useRouter();

  const updateParams = (nextCategory: string, nextSort: string, nextPage: number) => {
    const params = new URLSearchParams();
    if (nextCategory) params.set('category', nextCategory);
    if (nextSort) params.set('sort', nextSort);
    if (nextPage > 1) params.set('page', String(nextPage));
    router.push(`/shop${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => updateParams('', sort, 1)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium font-body transition-all duration-200',
            !category ? 'bg-brand-500 text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-brand-50 hover:text-brand-600 border border-gray-200'
          )}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => updateParams(cat, sort, 1)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium font-body transition-all duration-200',
              category === cat ? 'bg-brand-500 text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-brand-50 hover:text-brand-600 border border-gray-200'
            )}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      <div className="relative">
        <select
          value={sort}
          onChange={(event) => updateParams(category, event.target.value, 1)}
          className="appearance-none pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-body text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-300"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
      </div>

    </div>
  );
}