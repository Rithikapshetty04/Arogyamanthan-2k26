import { useLanguage } from '../../context/LanguageContext'

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
      <span className="font-medium text-slate-700 dark:text-slate-200">{t('language')}</span>
      <select value={language} onChange={(e) => setLanguage(e.target.value)} className="rounded-xl border border-slate-200 bg-transparent px-3 py-2 outline-none dark:border-slate-700">
        <option value="en">English</option>
        <option value="kn">Kannada</option>
        <option value="hi">Hindi</option>
        <option value="ta">Tamil</option>
        <option value="te">Telugu</option>
      </select>
    </label>
  )
}
