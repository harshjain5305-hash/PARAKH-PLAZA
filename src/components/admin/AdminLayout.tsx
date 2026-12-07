import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Package,
  PlusCircle,
} from 'lucide-react';
import { BUSINESS_INFO } from '../../data/businessInfo';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export function AdminLayout({ children }: { children: ReactNode }) {
  const { profile, user, signOut } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const navLinks = [
    { to: '/admin', label: t.admin.overviewTab, icon: LayoutDashboard, end: true },
    { to: '/admin/products', label: t.admin.productsTab, icon: Package, end: true },
    { to: '/admin/products/new', label: t.admin.addProductTab, icon: PlusCircle, end: true },
    { to: '/admin/categories', label: t.admin.categoriesTab, icon: FolderTree, end: true },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={BUSINESS_INFO.logoUrl}
              alt="Parakh Plaza"
              className="h-9 w-9 rounded-lg border border-slate-200 object-cover"
            />
            <div>
              <span className="block text-sm font-extrabold text-slate-900">
                {t.admin.dashboardTitle}
              </span>
              <span className="block text-xs text-slate-500">
                {profile?.full_name || user?.email}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-md px-2 py-1 ${
                  lang === 'en' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('mr')}
                className={`rounded-md px-2 py-1 ${
                  lang === 'mr' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                मराठी
              </button>
            </div>

            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:inline-flex"
            >
              <span>{t.admin.viewPublicSite}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t.admin.logout}</span>
            </button>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="border-t border-slate-100 bg-slate-50/70">
          <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
