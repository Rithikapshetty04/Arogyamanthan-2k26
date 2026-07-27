import PageShell from '../../components/Common/PageShell'
import { useLanguage } from '../../context/LanguageContext'

export default function Privacy() {
  const { t } = useLanguage()
  return (
    <PageShell title={t('privacy')}>
      <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
        <p className="text-lg text-slate-600 dark:text-slate-300">Your health data is handled with care. MediVerse stores sensitive information locally with encryption-ready safeguards and supports secure syncing practices.</p>
      </div>
    </PageShell>
  )
}
