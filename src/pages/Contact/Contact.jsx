import PageShell from '../../components/Common/PageShell'
import { useLanguage } from '../../context/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()
  return (
    <PageShell title={t('contact')}>
      <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
        <p className="text-lg text-slate-600 dark:text-slate-300">Need help? Reach our care team at support@mediverse.ai or call +91 80 0000 0000.</p>
      </div>
    </PageShell>
  )
}
