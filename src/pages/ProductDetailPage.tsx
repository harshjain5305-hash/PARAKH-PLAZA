import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isSupabaseConfigured } from '../lib/supabase';
import { fetchProductBySlug, fetchPublishedProducts } from '../services/catalogue';
import type { ProductWithCategory } from '../types/database';
import { buildProductWhatsAppUrl, formatPriceINR } from '../utils/whatsapp';
import { ProductCard } from '../components/ProductCard';
import { SupabaseConfigNotice } from '../components/SupabaseConfigNotice';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, pickText } = useLanguage();

  const [product, setProduct] = useState<ProductWithCategory | null>(null);
  const [related, setRelated] = useState<ProductWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const productName = product ? pickText(product.name_en, product.name_mr) : t.products.title;
  const productDescription = product
    ? pickText(product.description_en, product.description_mr)
    : '';
  useDocumentTitle(productName, productDescription || t.products.noDescription);

  useEffect(() => {
    if (!isSupabaseConfigured || !slug) {
      setLoading(false);
      return;
    }

    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        const item = await fetchProductBySlug(slug);
        if (!active) return;
        setProduct(item);

        if (item?.category_id) {
          const sameCat = await fetchPublishedProducts({
            categoryId: item.category_id,
            limit: 5,
          });
          if (active) {
            setRelated(sameCat.filter((p) => p.id !== item.id).slice(0, 4));
          }
        } else {
          setRelated([]);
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
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="h-96 animate-pulse rounded-3xl bg-slate-200/70" />
          <div className="h-72 animate-pulse rounded-3xl bg-slate-200/70" />
        </div>
      ) : error ? (
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {error}
        </div>
      ) : !product ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <h1 className="text-2xl font-bold text-slate-900">{t.products.notFoundTitle}</h1>
          <p className="mt-2 text-sm text-slate-600">{t.products.notFoundDescription}</p>
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Image */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
                <img
                  src={product.image_url}
                  alt={productName}
                  className="mx-auto max-h-[440px] w-full object-contain"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center lg:col-span-6">
              {product.category && (
                <Link
                  to={`/categories/${product.category.slug}`}
                  className="inline-flex w-fit rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-blue-700 hover:bg-blue-100"
                >
                  {pickText(product.category.name_en, product.category.name_mr)}
                </Link>
              )}

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {productName}
              </h1>

              <div className="mt-4">
                {product.price !== null && product.price > 0 ? (
                  <p className="text-2xl font-extrabold text-slate-900">
                    {formatPriceINR(product.price)}
                  </p>
                ) : (
                  <span className="inline-block rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700">
                    {t.products.enquireForPrice}
                  </span>
                )}
              </div>

              <div className="mt-6 border-t border-slate-200 pt-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t.products.descriptionLabel}
                </h2>
                <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-slate-600">
                  {productDescription || t.products.noDescription}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildProductWhatsAppUrl(productName, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#29A71A] px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#228e15]"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{t.products.enquireWhatsApp}</span>
                </a>

                <a
                  href={BUSINESS_INFO.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:bg-slate-50"
                >
                  <Phone className="h-4 w-4 text-blue-600" />
                  <span>{t.products.callShowroom}</span>
                </a>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span>
                  {lang === 'mr' ? BUSINESS_INFO.addressMr : BUSINESS_INFO.addressEn}
                </span>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-16 border-t border-slate-200 pt-12">
              <h2 className="text-2xl font-extrabold text-slate-900">{t.products.relatedTitle}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
