import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ProductWithCategory } from '../types/database';
import { buildProductWhatsAppUrl, formatPriceINR } from '../utils/whatsapp';

interface ProductCardProps {
  product: ProductWithCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  const { lang, t, pickText } = useLanguage();
  const productName = pickText(product.name_en, product.name_mr);
  const categoryName = product.category
    ? pickText(product.category.name_en, product.category.name_mr)
    : '';
  const whatsappUrl = buildProductWhatsAppUrl(productName, lang);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100"
      >
        <img
          src={product.image_url}
          alt={productName}
          loading="lazy"
          className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
        />
        {product.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-blue-600 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-xs">
            {t.products.featuredBadge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {categoryName && (
          <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
            {categoryName}
          </span>
        )}

        <Link to={`/products/${product.slug}`} className="mt-1.5 block">
          <h3 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-700 transition-colors">
            {productName}
          </h3>
        </Link>

        <div className="mt-2">
          {product.price !== null && product.price > 0 ? (
            <p className="text-base font-bold text-slate-900">{formatPriceINR(product.price)}</p>
          ) : (
            <p className="text-xs font-medium text-slate-500">{t.products.enquireForPrice}</p>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#29A71A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#228e15]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{t.products.enquireWhatsApp}</span>
          </a>

          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <span>{t.products.viewDetails}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
