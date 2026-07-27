import { FiActivity, FiShield, FiHeadphones } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

export default function QuickActions() {
  const { t } = useLanguage()

  const actions = [
    { title: t('quickActionSymptomCheck'), icon: FiActivity, to: '/symptom-checker' },
    { title: t('quickActionSecureRecords'), icon: FiShield, to: '/health-locker' },
    { title: t('quickActionVoiceHelp'), icon: FiHeadphones, to: '/voice-consultation' },
  ]
  return (
    <section>
      <h3 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white">{t('quickActions')}</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {actions.map((action) => (
          <Link key={action.title} to={action.to} className="rounded-3xl border border-slate-200 bg-white/90 p-5 text-left shadow-sm transition hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-900/80">
            <action.icon className="text-emerald-600" size={22} />
            <p className="mt-3 font-semibold text-slate-900 dark:text-white">{action.title}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
