import { ExternalLink, Mail, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function ContactPage() {
  const { lang, t } = useLanguage();
  useDocumentTitle(t.contact.title, t.contact.subtitle);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {t.contact.title}
        </h1>
        <p className="mt-2 text-base text-slate-600">{t.contact.subtitle}</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Primary WhatsApp & Phones */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-3xl border border-green-200 bg-gradient-to-br from-green-50 to-white p-7 shadow-xs">
            <h2 className="text-xl font-extrabold text-slate-900">
              {t.contact.whatsappCardTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t.contact.whatsappCardDesc}</p>
            <a
              href={buildGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#29A71A] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#228e15]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{t.contact.whatsappButton}</span>
            </a>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900">{t.contact.phoneTitle}</h2>
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {t.contact.primaryPhoneLabel}
                  </p>
                  <p className="mt-0.5 text-base font-bold text-slate-900">
                    {BUSINESS_INFO.primaryPhoneDisplay}
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.primaryPhoneHref}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call</span>
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {t.contact.additionalPhoneLabel}
                  </p>
                  <p className="mt-0.5 text-base font-bold text-slate-900">
                    {BUSINESS_INFO.additionalPhoneDisplay}
                  </p>
                </div>
                <a
                  href={BUSINESS_INFO.additionalPhoneHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Address, Email, Owners, Map */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wide text-slate-400">
                    {t.contact.addressTitle}
                  </h2>
                  <p className="mt-1 text-base font-semibold text-slate-900">
                    {lang === 'mr' ? BUSINESS_INFO.addressMr : BUSINESS_INFO.addressEn}
                  </p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    <span>{t.contact.directionsButton}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5 flex items-start gap-3.5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wide text-slate-400">
                    {t.contact.emailTitle}
                  </h2>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="mt-1 inline-block text-base font-semibold text-blue-600 hover:underline"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5 flex items-start gap-3.5">
                <User className="mt-1 h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wide text-slate-400">
                    {t.contact.ownersTitle}
                  </h2>
                  <p className="mt-1 text-base font-semibold text-slate-900">
                    {BUSINESS_INFO.owners
                      .map((o) => (lang === 'mr' ? o.nameMr : o.nameEn))
                      .join(' & ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Map Preview */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
            <iframe
              title="Parakh Plaza Malkapur Location"
              src="https://maps.google.com/maps?q=Parakh%20Plaza%20Opposite%20Bus%20Stand%20Malkapur%20443101&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
