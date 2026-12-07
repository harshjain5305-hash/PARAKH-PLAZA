import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useLanguage } from '../context/LanguageContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const { lang, t } = useLanguage();
  const whatsappUrl = buildGeneralWhatsAppUrl(lang);

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={BUSINESS_INFO.logoUrl}
                alt={lang === 'mr' ? BUSINESS_INFO.nameMr : BUSINESS_INFO.nameEn}
                className="h-11 w-11 rounded-lg object-cover border border-slate-700"
              />
              <div>
                <h2 className="text-lg font-bold text-white">
                  {lang === 'mr' ? BUSINESS_INFO.nameMr : BUSINESS_INFO.nameEn}
                </h2>
                <p className="text-xs text-slate-400">
                  {lang === 'mr' ? BUSINESS_INFO.businessTypeMr : BUSINESS_INFO.businessTypeEn}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">{t.footer.description}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#29A71A] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#228e15]"
            >
              <MessageCircle className="h-4 w-4" />
              {t.nav.enquireWhatsApp}
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  {t.nav.products}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  {t.nav.gallery}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.contactUs}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {lang === 'mr' ? BUSINESS_INFO.addressMr : BUSINESS_INFO.addressEn}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-green-400" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href={BUSINESS_INFO.primaryPhoneHref} className="hover:text-white">
                    {BUSINESS_INFO.primaryPhoneDisplay}
                  </a>
                  <span className="text-slate-600">|</span>
                  <a href={BUSINESS_INFO.additionalPhoneHref} className="hover:text-white">
                    {BUSINESS_INFO.additionalPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white">
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.footer.ownerPortal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
