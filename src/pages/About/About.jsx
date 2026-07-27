import PageShell from '../../components/Common/PageShell'
import { useLanguage } from '../../context/LanguageContext'

export default function About() {
  const { t } = useLanguage()
  return (
    <PageShell title={t('about')}>
      <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
        <p className="text-lg text-slate-600 dark:text-slate-300">MediVerse is crafted to bring compassionate, AI-assisted healthcare guidance to every user—especially in moments when speed, clarity, and comfort matter most.</p>
      </div>
    </PageShell>
  )
}
