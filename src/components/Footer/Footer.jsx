import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-slate-200 bg-slate-50/80 py-8 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 MediVerse. {t('tagline')}</p>
        <div className="flex gap-4">
          <Link to="/privacy" className="hover:text-emerald-600">{t('privacy')}</Link>
          <Link to="/about" className="hover:text-emerald-600">{t('about')}</Link>
          <Link to="/contact" className="hover:text-emerald-600">{t('contact')}</Link>
        </div>
      </div>
    </footer>
  )
}
