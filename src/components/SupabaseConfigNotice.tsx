import { AlertTriangle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function SupabaseConfigNotice() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900 shadow-xs">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div>
          <h3 className="text-base font-bold">{t.products.configNoticeTitle}</h3>
          <p className="mt-1 text-sm leading-relaxed text-amber-800">
            {t.products.configNoticeBody}
          </p>
        </div>
      </div>
    </div>
  );
}
