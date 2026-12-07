import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Calendar, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isSupabaseConfigured } from '../lib/supabase';
import { fetchCategories, fetchPublishedProducts } from '../services/catalogue';
import type { Category, ProductWithCategory } from '../types/database';
import { buildGeneralWhatsAppUrl, buildProductWhatsAppUrl } from '../utils/whatsapp';
import { ProductCard } from '../components/ProductCard';
import { SupabaseConfigNotice } from '../components/SupabaseConfigNotice';

export function HomePage() {
  const { lang, t, pickText } = useLanguage();
  useDocumentTitle(
    lang === 'mr' ? 'मुख्यपृष्ठ — इलेक्ट्रॉनिक्स व फर्निचर शोरूम' : 'Electronics & Furniture Showroom, Malkapur',
    t.hero.subtitle
  );

  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<ProductWithCategory[]>([]);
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
        const [cats, prods] = await Promise.all([
          fetchCategories(),
          fetchPublishedProducts({ featuredOnly: true, limit: 8 }),
        ]);
        if (!active) return;
        setCategories(cats);
        setFeaturedProducts(prods);
        setError(null);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Failed to load showroom data.');
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  const financeProductName = lang === 'mr' ? 'सोपी फायनान्स सुविधा' : 'Easy Finance Options';

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-blue-50/50 to-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                {t.hero.badge}
              </span>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                {t.hero.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <span>{t.hero.browseCatalogue}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={buildGeneralWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#29A71A] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#228e15]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.hero.whatsappUs}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lg">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                  <img
                    src={BUSINESS_INFO.logoUrl}
                    alt={lang === 'mr' ? BUSINESS_INFO.nameMr : BUSINESS_INFO.nameEn}
                    className="h-16 w-16 rounded-2xl border border-slate-200 object-cover"
                  />
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      {lang === 'mr' ? BUSINESS_INFO.nameMr : BUSINESS_INFO.nameEn}
                    </h2>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {lang === 'mr' ? BUSINESS_INFO.taglineMr : BUSINESS_INFO.taglineEn}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {t.hero.establishedLabel}
                      </dt>
                      <dd className="font-semibold text-slate-800">{t.hero.establishedValue}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {t.hero.businessTypeLabel}
                      </dt>
                      <dd className="font-semibold text-slate-800">{t.hero.businessTypeValue}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {t.hero.locationLabel}
                      </dt>
                      <dd className="font-semibold text-slate-800">{t.hero.locationValue}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supabase Notice if unconfigured */}
      {!isSupabaseConfigured && (
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <SupabaseConfigNotice />
        </section>
      )}

      {/* Categories Section */}
      {isSupabaseConfigured && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t.home.categoriesTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                {t.home.categoriesSubtitle}
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              <span>{t.home.viewAllCategories}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-52 animate-pulse rounded-2xl bg-slate-200/70" />
              ))}
            </div>
          ) : error ? (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/categories/${category.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    {category.image_url ? (
                      <img
                        src={category.image_url}
                        alt={pickText(category.name_en, category.name_mr)}
                        loading="lazy"
                        className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-400">
                        <Building2 className="h-8 w-8" />
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700">
                      {pickText(category.name_en, category.name_mr)}
                    </h3>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Featured Products */}
      {isSupabaseConfigured && (
        <section className="border-y border-slate-200/80 bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {t.home.featuredTitle}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                  {t.home.featuredSubtitle}
                </p>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
              >
                <span>{t.home.viewAllProducts}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {loading ? (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="h-80 animate-pulse rounded-2xl bg-slate-100" />
                ))}
              </div>
            ) : featuredProducts.length > 0 ? (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm text-slate-500">{t.products.emptyTitle}</p>
            )}
          </div>
        </section>
      )}

      {/* Easy Finance Highlight */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
          <div className="grid items-center gap-8 p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-50">
                {t.home.financeBadge}
              </span>
              <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">{t.home.financeTitle}</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100 sm:text-base">
                {t.home.financeDescription}
              </p>
              <a
                href={buildProductWhatsAppUrl(financeProductName, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#29A71A] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#228e15]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.home.financeCta}</span>
              </a>
            </div>
            <div className="lg:col-span-5">
              <img
                src={BUSINESS_INFO.financeBannerUrl}
                alt={financeProductName}
                loading="lazy"
                className="mx-auto max-h-56 w-full rounded-2xl bg-white object-contain p-2 shadow-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About & Visit Strip */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              {t.home.aboutTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.home.aboutDescription}
            </p>
            <Link
              to="/about"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              <span>{t.home.readMoreAbout}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              {t.home.visitTitle}
            </h2>
            <p className="mt-3 flex items-start gap-2 text-sm text-slate-600 sm:text-base">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
              <span>{t.home.visitSubtitle}</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                <MapPin className="h-4 w-4" />
                <span>{t.home.openInMaps}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                <span>{t.nav.contact}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
