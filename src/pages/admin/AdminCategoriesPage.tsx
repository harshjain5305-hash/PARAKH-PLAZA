import { useEffect, useState, type FormEvent } from 'react';
import { Pencil, PlusCircle, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  createCategory,
  deleteCategory,
  fetchCategories,
  updateCategory,
} from '../../services/catalogue';
import type { Category } from '../../types/database';
import { slugify } from '../../utils/whatsapp';
import { AdminLayout } from '../../components/admin/AdminLayout';

export function AdminCategoriesPage() {
  const { t } = useLanguage();
  useDocumentTitle(t.admin.categoriesTab);

  const [categories, setCategories] = useState<Category[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameEn, setNameEn] = useState('');
  const [nameMr, setNameMr] = useState('');
  const [slug, setSlug] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [sortOrder, setSortOrder] = useState('0');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      const data = await fetchCategories();
      setCategories(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load categories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setNameEn('');
    setNameMr('');
    setSlug('');
    setImageUrl('');
    setSortOrder('0');
  };

  const startEdit = (cat: Category) => {
    setEditingId(cat.id);
    setNameEn(cat.name_en);
    setNameMr(cat.name_mr);
    setSlug(cat.slug);
    setImageUrl(cat.image_url ?? '');
    setSortOrder(String(cat.sort_order));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!nameEn.trim() || !nameMr.trim()) {
      setError('Both English and Marathi category names are required.');
      return;
    }

    const payload = {
      name_en: nameEn.trim(),
      name_mr: nameMr.trim(),
      slug: slugify(slug || nameEn),
      image_url: imageUrl.trim() || null,
      sort_order: Number(sortOrder) || 0,
    };

    try {
      setSaving(true);
      if (editingId) {
        await updateCategory(editingId, payload);
      } else {
        await createCategory(payload);
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save category.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat: Category) => {
    if (!window.confirm(`Delete category "${cat.name_en}"? Categories with products cannot be deleted.`)) {
      return;
    }
    try {
      await deleteCategory(cat.id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete category.');
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-2xl font-extrabold text-slate-900">{t.admin.categoriesTab}</h1>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5"
        >
          <h2 className="text-base font-extrabold text-slate-900">
            {editingId ? t.admin.edit : t.admin.categoriesTab}
          </h2>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
              Name (English) *
            </label>
            <input
              type="text"
              required
              value={nameEn}
              onChange={(e) => {
                setNameEn(e.target.value);
                if (!editingId) setSlug(slugify(e.target.value));
              }}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
              Name (Marathi) *
            </label>
            <input
              type="text"
              required
              value={nameMr}
              onChange={(e) => setNameMr(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                Slug *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                Sort Order
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
              Image URL (Optional)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60"
            >
              <PlusCircle className="h-4 w-4" />
              <span>{saving ? t.admin.saving : t.admin.saveProduct}</span>
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t.admin.cancel}
              </button>
            )}
          </div>
        </form>

        {/* List */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-7">
          {loading ? (
            <div className="p-8 text-center text-sm text-slate-500">{t.products.loading}</div>
          ) : (
            <div className="divide-y divide-slate-100">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50/70"
                >
                  <div>
                    <p className="font-bold text-slate-900">{cat.name_en}</p>
                    <p className="text-xs text-slate-500">
                      {cat.name_mr} • /{cat.slug} • #{cat.sort_order}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(cat)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>{t.admin.edit}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>{t.admin.delete}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
