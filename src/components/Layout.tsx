import type { ReactNode } from 'react';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useLanguage } from '../context/LanguageContext';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export function Layout({ children }: { children: ReactNode }) {
  const { lang, t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Mobile Floating WhatsApp CTA */}
      <a
        href={buildGeneralWhatsAppUrl(lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.nav.enquireWhatsApp}
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#29A71A] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#228e15] sm:hidden"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
