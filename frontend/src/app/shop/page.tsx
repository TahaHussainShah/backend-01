import ProductCard from '@/components/shop/ProductCard';
import ShopControls from '@/components/shop/ShopControls';
import { productsApi } from '@/lib/api';
import { categoryLabels, cn } from '@/lib/utils';

export default async function ShopPage({ searchParams }: { searchParams?: Record<string, string | string[] | undefined> }) {
  const category = typeof searchParams?.category === 'string' ? searchParams.category : '';
  const sort = typeof searchParams?.sort === 'string' ? searchParams.sort : 'newest';
  const page = Number(Array.isArray(searchParams?.page) ? searchParams?.page[0] : searchParams?.page) || 1;

  const params: Record<string, any> = { sort, page, limit: 12 };
  if (category) params.category = category;

  let products: any[] = [];
  let pagination = { page: 1, pages: 1, total: 0 };

  try {
    const res = await productsApi.getAll(params);
    products = res.data.data;
    pagination = res.data.pagination || pagination;
  } catch (err) {
    console.error('Failed to fetch products (server):', err);
  }

  return (
    <div className="min-h-screen bg-cream pt-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="section-container py-8">
          <div>
            <span className="font-accent text-brand-500 text-xl">Browse</span>
            <h1 className="font-display text-4xl font-light text-gray-900">
              {category ? categoryLabels[category] || category : 'All Collections'}
            </h1>
            <p className="font-body text-gray-500 mt-1">{pagination.total} products</p>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        {/* Filter bar */}
        <ShopControls category={category} sort={sort} />

        {/* Products grid */}
        {products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🌸</div>
            <h3 className="font-display text-2xl text-gray-600 mb-2">No products found</h3>
            <p className="font-body text-gray-400">Try a different category or filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
              <a
                key={p}
                href={`/shop?page=${p}${category ? `&category=${category}` : ''}${sort ? `&sort=${sort}` : ''}`}
                className={cn(
                  'w-10 h-10 rounded-xl text-sm font-body font-medium transition-all duration-200 inline-flex items-center justify-center',
                  page === p ? 'bg-brand-500 text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-brand-50 border border-gray-200'
                )}
              >
                {p}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
