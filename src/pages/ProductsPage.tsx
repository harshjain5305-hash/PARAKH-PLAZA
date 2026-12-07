import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isSupabaseConfigured } from '../lib/supabase';
import { fetchCategories, fetchPublishedProducts } from '../services/catalogue';
import type { Category, ProductWithCategory } from '../types/database';
import { ProductCard } from '../components/ProductCard';
import { SupabaseConfigNotice } from '../components/SupabaseConfigNotice';

export function ProductsPage() {
  const { t, pickText } = useLanguage();
  useDocumentTitle(t.products.title, t.products.subtitle);

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<ProductWithCategory[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        const [cats, prods] = await Promise.all([fetchCategories(), fetchPublishedProducts()]);
        if (!active) return;
        setCategories(cats);
        setProducts(prods);
        setError(null);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : t.products.errorTitle);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [t.products.errorTitle]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategoryId === 'all' || product.category_id === selectedCategoryId;

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        product.name_en.toLowerCase().includes(q) ||
        product.name_mr.toLowerCase().includes(q) ||
        (product.description_en?.toLowerCase().includes(q) ?? false) ||
        (product.description_mr?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [products, selectedCategoryId, searchQuery]);

  const resetFilters = () => {
    setSelectedCategoryId('all');
    setSearchQuery('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {t.products.title}
        </h1>
        <p className="mt-2 text-base text-slate-600">{t.products.subtitle}</p>
      </div>

      {!isSupabaseConfigured ? (
        <div className="mt-8">
          <SupabaseConfigNotice />
        </div>
      ) : (
        <>
          {/* Search & Category Filters */}
          <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.products.searchPlaceholder}
                aria-label={t.products.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategoryId('all')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  selectedCategoryId === 'all'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t.products.allCategories}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    selectedCategoryId === cat.id
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {pickText(cat.name_en, cat.name_mr)}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          {loading ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div key={n} className="h-80 animate-pulse rounded-2xl bg-slate-200/70" />
              ))}
            </div>
          ) : error ? (
            <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
              <p className="font-bold">{t.products.errorTitle}</p>
              <p className="mt-1">{error}</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <h2 className="text-lg font-bold text-slate-900">{t.products.emptyTitle}</h2>
              <p className="mt-1.5 text-sm text-slate-600">{t.products.emptyDescription}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                {t.products.resetFilters}
              </button>
            </div>
          ) : (
            <>
              <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {t.products.showingCount.replace('{count}', String(filteredProducts.length))}
              </p>
              <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
