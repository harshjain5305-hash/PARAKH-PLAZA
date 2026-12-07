import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, FolderTree, Package, PlusCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { fetchAllProductsAdmin, fetchCategories } from '../../services/catalogue';
import type { Category, ProductWithCategory } from '../../types/database';
import { AdminLayout } from '../../components/admin/AdminLayout';

export function AdminDashboardPage() {
  const { t, pickText } = useLanguage();
  useDocumentTitle(t.admin.dashboardTitle);

  const [products, setProducts] = useState<ProductWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        const [prods, cats] = await Promise.all([fetchAllProductsAdmin(), fetchCategories()]);
        if (!active) return;
        setProducts(prods);
        setCategories(cats);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Failed to load dashboard metrics.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const totalProducts = products.length;
  const publishedCount = products.filter((p) => p.is_published).length;
  const unpublishedCount = totalProducts - publishedCount;

  const stats = [
    {
      label: t.admin.totalProducts,
      value: totalProducts,
      icon: Package,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: t.admin.publishedProducts,
      value: publishedCount,
      icon: Eye,
      color: 'bg-green-50 text-green-600',
    },
    {
      label: t.admin.unpublishedProducts,
      value: unpublishedCount,
      icon: EyeOff,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      label: t.admin.totalCategories,
      value: categories.length,
      icon: FolderTree,
      color: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <AdminLayout>
      {error && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {stat.label}
                </span>
                <span className={`rounded-lg p-2 ${stat.color}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {loading ? '—' : stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-extrabold text-slate-900">{t.admin.quickActions}</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/admin/products/new"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{t.admin.addNewProduct}</span>
          </Link>
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            <Package className="h-4 w-4" />
            <span>{t.admin.manageProducts}</span>
          </Link>
          <Link
            to="/admin/categories"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            <FolderTree className="h-4 w-4" />
            <span>{t.admin.manageCategories}</span>
          </Link>
        </div>
      </div>

      {/* Recent Products */}
      {!loading && products.length > 0 && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">{t.admin.productsTab}</h2>
            <Link to="/admin/products" className="text-xs font-bold text-blue-600 hover:underline">
              {t.admin.manageProducts}
            </Link>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {products.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.image_url}
                    alt={p.name_en}
                    className="h-10 w-10 shrink-0 rounded-lg border border-slate-200 object-contain bg-slate-50"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {pickText(p.name_en, p.name_mr)}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {p.category ? pickText(p.category.name_en, p.category.name_mr) : ''}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    p.is_published
                      ? 'bg-green-50 text-green-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {p.is_published ? t.admin.published : t.admin.draft}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
