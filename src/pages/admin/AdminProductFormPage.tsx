import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ImagePlus, Save } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  createProduct,
  fetchCategories,
  fetchProductByIdAdmin,
  updateProduct,
  uploadProductImage,
} from '../../services/catalogue';
import type { Category } from '../../types/database';
import { slugify } from '../../utils/whatsapp';
import { AdminLayout } from '../../components/admin/AdminLayout';

export function AdminProductFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { t, pickText } = useLanguage();

  useDocumentTitle(isEdit ? t.admin.updateProduct : t.admin.createProduct);

  const [categories, setCategories] = useState<Category[]>([]);
  const [nameEn, setNameEn] = useState('');
  const [nameMr, setNameMr] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [categoryId, setCategoryId] = useState('');
  const [priceStr, setPriceStr] = useState('');
  const [descEn, setDescEn] = useState('');
  const [descMr, setDescMr] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [featured, setFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        const cats = await fetchCategories();
        if (!active) return;
        setCategories(cats);

        if (id) {
          const existing = await fetchProductByIdAdmin(id);
          if (!active) return;
          if (!existing) {
            setError('Product not found.');
            return;
          }
          setNameEn(existing.name_en);
          setNameMr(existing.name_mr);
          setSlug(existing.slug);
          setSlugTouched(true);
          setCategoryId(existing.category_id);
          setPriceStr(existing.price !== null ? String(existing.price) : '');
          setDescEn(existing.description_en ?? '');
          setDescMr(existing.description_mr ?? '');
          setImageUrl(existing.image_url);
          setPreviewUrl(existing.image_url);
          setFeatured(existing.featured);
          setIsPublished(existing.is_published);
        } else if (cats.length > 0) {
          setCategoryId(cats[0].id);
        }
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Failed to load form data.');
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [id]);

  const handleNameEnChange = (value: string) => {
    setNameEn(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!nameEn.trim() || !nameMr.trim()) {
      setError('Both English and Marathi product names are required.');
      return;
    }
    if (!slug.trim()) {
      setError('A unique URL slug is required.');
      return;
    }
    if (!categoryId) {
      setError('Please select a category.');
      return;
    }
    if (!selectedFile && !imageUrl.trim()) {
      setError('Please upload a product image or provide an image URL.');
      return;
    }

    const parsedPrice = priceStr.trim() === '' ? null : Number(priceStr);
    if (parsedPrice !== null && (Number.isNaN(parsedPrice) || parsedPrice <= 0)) {
      setError('Price must be a positive number or left blank for enquiry.');
      return;
    }

    try {
      setSaving(true);
      let finalImageUrl = imageUrl.trim();
      if (selectedFile) {
        finalImageUrl = await uploadProductImage(selectedFile, 'products');
      }

      const payload = {
        category_id: categoryId,
        name_en: nameEn.trim(),
        name_mr: nameMr.trim(),
        slug: slugify(slug),
        description_en: descEn.trim() || null,
        description_mr: descMr.trim() || null,
        price: parsedPrice,
        image_url: finalImageUrl,
        featured,
        is_published: isPublished,
      };

      if (isEdit && id) {
        await updateProduct(id, payload);
      } else {
        await createProduct(payload);
      }

      navigate('/admin/products');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save product.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <Link
        to="/admin/products"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t.admin.backToProducts}</span>
      </Link>

      <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
        {isEdit ? t.admin.updateProduct : t.admin.createProduct}
      </h1>

      {loading ? (
        <div className="mt-6 h-96 animate-pulse rounded-2xl bg-white" />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-12"
        >
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 lg:col-span-12">
              {error}
            </div>
          )}

          {/* Left Column */}
          <div className="space-y-5 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {t.admin.nameEnLabel}
                </label>
                <input
                  type="text"
                  required
                  value={nameEn}
                  onChange={(e) => handleNameEnChange(e.target.value)}
                  placeholder="e.g. LED TV"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {t.admin.nameMrLabel}
                </label>
                <input
                  type="text"
                  required
                  value={nameMr}
                  onChange={(e) => setNameMr(e.target.value)}
                  placeholder="उदा. एलईडी टीव्ही"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {t.admin.slugLabel}
                </label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value);
                  }}
                  placeholder="led-tv"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {t.admin.categoryLabel}
                </label>
                <select
                  required
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {pickText(cat.name_en, cat.name_mr)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                {t.admin.priceLabel}
              </label>
              <input
                type="number"
                min="1"
                step="1"
                value={priceStr}
                onChange={(e) => setPriceStr(e.target.value)}
                placeholder="Leave blank for enquiry-only"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                {t.admin.descEnLabel}
              </label>
              <textarea
                rows={3}
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                {t.admin.descMrLabel}
              </label>
              <textarea
                rows={3}
                value={descMr}
                onChange={(e) => setDescMr(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>{t.admin.publishedLabel}</span>
              </label>

              <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>{t.admin.featuredLabel}</span>
              </label>
            </div>
          </div>

          {/* Right Column: Image Upload + Preview */}
          <div className="space-y-4 lg:col-span-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                {t.admin.uploadImage}
              </label>
              <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-blue-400 hover:bg-blue-50/40">
                <ImagePlus className="h-8 w-8 text-slate-400" />
                <span className="mt-2 text-xs font-semibold text-slate-600">
                  {selectedFile ? selectedFile.name : 'Click to choose PNG, JPG, or WebP'}
                </span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                {t.admin.imageUrlLabel}
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value);
                  if (!selectedFile) setPreviewUrl(e.target.value);
                }}
                placeholder="https://..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            {(previewUrl || imageUrl) && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                  {t.admin.imagePreview}
                </p>
                <div className="mt-1.5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <img
                    src={previewUrl || imageUrl}
                    alt="Preview"
                    className="mx-auto max-h-56 object-contain"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? t.admin.saving : t.admin.saveProduct}</span>
            </button>
          </div>
        </form>
      )}
    </AdminLayout>
  );
}
