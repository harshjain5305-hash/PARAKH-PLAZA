import { BUSINESS_INFO } from '../data/businessInfo';
import type { Language } from '../types/database';

export function buildProductWhatsAppUrl(productName: string, lang: Language): string {
  const message =
    lang === 'mr'
      ? `नमस्कार पारख प्लाझा,\n\nमला "${productName}" या उत्पादनाबद्दल अधिक माहिती आणि उपलब्धता हवी आहे.\n\nधन्यवाद.`
      : `Hello Parakh Plaza, I am interested in ${productName}. Please share more details and availability.`;

  return `https://wa.me/${BUSINESS_INFO.primaryWhatsAppDigits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(lang: Language): string {
  const message =
    lang === 'mr'
      ? 'नमस्कार पारख प्लाझा, मला शोरूममधील उत्पादनांबद्दल माहिती हवी आहे.'
      : 'Hello Parakh Plaza, I would like to enquire about products at your showroom.';

  return `https://wa.me/${BUSINESS_INFO.primaryWhatsAppDigits}?text=${encodeURIComponent(message)}`;
}

export function formatPriceINR(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
