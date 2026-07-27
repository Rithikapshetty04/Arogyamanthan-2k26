import PageShell from '../../components/Common/PageShell'
import LanguageSelector from '../../components/LanguageSelector/LanguageSelector'
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle'
import { useTheme } from '../../context/ThemeContext'
import { useLanguage } from '../../context/LanguageContext'

export default function Settings() {
  const { accessibilityMode, setAccessibilityMode, largeFontMode, setLargeFontMode } = useTheme()
  const { t } = useLanguage()

  return (
    <PageShell title={t('settings')}>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{t('accessibility')}</h2>
          <div className="mt-5 space-y-4">
            <label className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
              <span>{t('accessibility')}</span>
              <input type="checkbox" checked={accessibilityMode} onChange={() => setAccessibilityMode(!accessibilityMode)} className="h-5 w-5" />
            </label>
            <label className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-950">
              <span>{t('largeFont')}</span>
              <input type="checkbox" checked={largeFontMode} onChange={() => setLargeFontMode(!largeFontMode)} className="h-5 w-5" />
            </label>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Preferences</h2>
          <div className="mt-5 space-y-4">
            <LanguageSelector />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </PageShell>
  )
}
