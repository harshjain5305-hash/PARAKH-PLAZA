import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Calendar, Clock, MapPin, MessageCircle, UserCheck } from 'lucide-react';
import { BUSINESS_INFO, SHOWROOM_RANGE_MENTIONS } from '../data/businessInfo';
import { useLanguage } from '../context/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function AboutPage() {
  const { lang, t } = useLanguage();
  useDocumentTitle(t.about.title, t.about.subtitle);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {t.about.title}
        </h1>
        <p className="mt-2 text-base text-slate-600 sm:text-lg">{t.about.subtitle}</p>
      </div>

      {/* Story + Key Facts */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-7 sm:p-9">
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            {t.about.storyTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{t.about.storyP1}</p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{t.about.storyP2}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
            >
              <span>{t.about.galleryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={buildGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#29A71A] px-5 py-3 text-sm font-bold text-white hover:bg-[#228e15]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.nav.enquireWhatsApp}</span>
            </a>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
            <h2 className="text-lg font-extrabold text-slate-900">{t.about.factsTitle}</h2>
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
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {t.about.ownersTitle}
                  </dt>
                  <dd className="font-semibold text-slate-800">
                    {BUSINESS_INFO.owners
                      .map((o) => (lang === 'mr' ? o.nameMr : o.nameEn))
                      .join(' & ')}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {t.hero.locationLabel}
                  </dt>
                  <dd className="font-semibold text-slate-800">
                    {lang === 'mr' ? BUSINESS_INFO.addressMr : BUSINESS_INFO.addressEn}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {t.about.hoursTitle}
                  </dt>
                  <dd className="text-slate-600">{t.about.hoursNote}</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Additional Showroom Range (Unconfirmed individual stock, enquire in store) */}
      <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-9">
        <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
          {t.about.additionalRangeTitle}
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">{t.about.additionalRangeNote}</p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {SHOWROOM_RANGE_MENTIONS.map((item) => (
            <span
              key={item.en}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
            >
              {lang === 'mr' ? item.mr : item.en}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
