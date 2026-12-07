import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Globe, Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useLanguage } from '../context/LanguageContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/products', label: t.nav.products, end: false },
    { to: '/about', label: t.nav.about, end: false },
    { to: '/gallery', label: t.nav.gallery, end: false },
    { to: '/contact', label: t.nav.contact, end: false },
  ];

  const whatsappUrl = buildGeneralWhatsAppUrl(lang);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
        >
          <img
            src={BUSINESS_INFO.logoUrl}
            alt={lang === 'mr' ? BUSINESS_INFO.nameMr : BUSINESS_INFO.nameEn}
            className="h-10 w-10 shrink-0 rounded-lg object-cover border border-slate-200 shadow-xs"
          />
          <div className="leading-tight whitespace-nowrap">
            <span className="block text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              {lang === 'mr' ? BUSINESS_INFO.nameMr : BUSINESS_INFO.nameEn}
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              {lang === 'mr' ? 'मलकापूर • स्थापना १९९२' : 'Malkapur • Est. 1992'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
          >
            <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-slate-400 sm:block" />
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2.5 py-1.5 transition-colors ${
                lang === 'en'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('mr')}
              aria-pressed={lang === 'mr'}
              className={`rounded-md px-2.5 py-1.5 transition-colors ${
                lang === 'mr'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              मराठी
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-[#29A71A] px-3.5 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#228e15] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden lg:inline">{t.nav.enquireWhatsApp}</span>
            <span className="lg:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#29A71A] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              {t.nav.enquireWhatsApp}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
