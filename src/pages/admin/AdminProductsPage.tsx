import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Pencil, PlusCircle, Search, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  deleteProduct,
  fetchAllProductsAdmin,
  fetchCategories,
  toggleProductPublish,
} from '../../services/catalogue';
import type { Category, ProductWithCategory } from '../../types/database';
import { formatPriceINR } from '../../utils/whatsapp';
import { AdminLayout } from '../../components/admin/AdminLayout';

export function AdminProductsPage() {
  const { t, pickText } = useLanguage();
  useDocumentTitle(t.admin.productsTab);

  const [products, setProducts] = useState<ProductWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'unpublished'>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProductWithCategory | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [prods, cats] = await Promise.all([fetchAllProductsAdmin(), fetchCategories()]);
      setProducts(prods);
      setCategories(cats);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (categoryFilter !== 'all' && p.category_id !== categoryFilter) return false;
      if (statusFilter === 'published' && !p.is_published) return false;
      if (statusFilter === 'unpublished' && p.is_published) return false;
      if (!q) return true;
      return (
        p.name_en.toLowerCase().includes(q) ||
        p.name_mr.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });
  }, [products, search, categoryFilter, statusFilter]);

  const handleTogglePublish = async (product: ProductWithCategory) => {
    try {
      setBusyId(product.id);
      const next = !product.is_published;
      await toggleProductPublish(product.id, next);
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, is_published: next } : p))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update publish status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setBusyId(deleteTarget.id);
      await deleteProduct(deleteTarget.id);
      setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete product.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-extrabold text-slate-900">{t.admin.productsTab}</h1>
        <Link
          to="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
        >
          <PlusCircle className="h-4 w-4" />
          <span>{t.admin.addNewProduct}</span>
        </Link>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Filters */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.admin.searchProducts}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
        >
          <option value="all">{t.products.allCategories}</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {pickText(cat.name_en, cat.name_mr)}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as 'all' | 'published' | 'unpublished')
          }
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
        >
          <option value="all">{t.admin.allStatuses}</option>
          <option value="published">{t.admin.publishedOnly}</option>
          <option value="unpublished">{t.admin.unpublishedOnly}</option>
        </select>
      </div>

      {/* Product List */}
      {loading ? (
        <div className="mt-6 space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-20 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-semibold text-slate-700">{t.products.emptyTitle}</p>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">{t.admin.productsTab}</th>
                  <th className="px-4 py-3">{t.products.categoryLabel}</th>
                  <th className="px-4 py-3">{t.admin.price}</th>
                  <th className="px-4 py-3">{t.admin.status}</th>
                  <th className="px-4 py-3 text-right">{t.admin.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image_url}
                          alt={product.name_en}
                          className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 bg-slate-50 object-contain"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{product.name_en}</p>
                          <p className="text-xs text-slate-500">{product.name_mr}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {product.category
                        ? pickText(product.category.name_en, product.category.name_mr)
                        : '—'}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-800">
                      {product.price !== null && product.price > 0
                        ? formatPriceINR(product.price)
                        : t.admin.enquiryOnly}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={busyId === product.id}
                        onClick={() => handleTogglePublish(product)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition ${
                          product.is_published
                            ? 'bg-green-50 text-green-700 hover:bg-green-100'
                            : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                        }`}
                      >
                        {product.is_published ? (
                          <Eye className="h-3.5 w-3.5" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {product.is_published ? t.admin.published : t.admin.draft}
                        </span>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`/admin/products/${product.id}/edit`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>{t.admin.edit}</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t.admin.delete}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-extrabold text-slate-900">
              {t.admin.confirmDeleteTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {t.admin.confirmDeleteBody.replace(
                '{name}',
                pickText(deleteTarget.name_en, deleteTarget.name_mr)
              )}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t.admin.cancel}
              </button>
              <button
                type="button"
                disabled={busyId === deleteTarget.id}
                onClick={handleConfirmDelete}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {t.admin.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
