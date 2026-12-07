import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isSupabaseConfigured } from '../lib/supabase';
import { fetchCategoryBySlug, fetchPublishedProducts } from '../services/catalogue';
import type { Category, ProductWithCategory } from '../types/database';
import { ProductCard } from '../components/ProductCard';
import { SupabaseConfigNotice } from '../components/SupabaseConfigNotice';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, pickText } = useLanguage();

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<ProductWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categoryName = category ? pickText(category.name_en, category.name_mr) : t.products.title;
  useDocumentTitle(categoryName);

  useEffect(() => {
    if (!isSupabaseConfigured || !slug) {
      setLoading(false);
      return;
    }

    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        const cat = await fetchCategoryBySlug(slug);
        if (!active) return;
        setCategory(cat);
        if (cat) {
          const prods = await fetchPublishedProducts({ categoryId: cat.id });
          if (active) setProducts(prods);
        } else {
          setProducts([]);
        }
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
  }, [slug, t.products.errorTitle]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/products"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t.products.backToProducts}</span>
      </Link>

      {!isSupabaseConfigured ? (
        <div className="mt-8">
          <SupabaseConfigNotice />
        </div>
      ) : loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-80 animate-pulse rounded-2xl bg-slate-200/70" />
          ))}
        </div>
      ) : error ? (
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {error}
        </div>
      ) : !category ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <h1 className="text-2xl font-bold text-slate-900">{t.categories.notFoundTitle}</h1>
          <p className="mt-2 text-sm text-slate-600">{t.categories.notFoundDescription}</p>
        </div>
      ) : (
        <>
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              {t.categories.productsIn}
            </p>
            <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {categoryName}
            </h1>
          </div>

          {products.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-700">{t.products.emptyTitle}</p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
