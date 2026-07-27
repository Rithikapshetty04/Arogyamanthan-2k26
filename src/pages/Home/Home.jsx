import { motion } from 'framer-motion'
import { FiArrowRight, FiActivity, FiShield, FiPlayCircle } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import PageShell from '../../components/Common/PageShell'
import DashboardCard from '../../components/DashboardCard/DashboardCard'
import QuickActions from '../../components/QuickActions/QuickActions'
import VoiceAssistant from '../../components/VoiceAssistant/VoiceAssistant'
import HealthTips from '../../components/HealthTips/HealthTips'
import { useLanguage } from '../../context/LanguageContext'

const cards = [
  { title: 'AI Symptom Checker', description: 'Understand symptoms with guided support.', icon: FiActivity, link: '/symptom-checker', accent: 'bg-emerald-100 text-emerald-700' },
  { title: 'Secure Locker', description: 'Keep health history and docs protected.', icon: FiShield, link: '/health-locker', accent: 'bg-sky-100 text-sky-700' },
  { title: 'Voice Consultation', description: 'Navigate and speak your needs naturally.', icon: FiPlayCircle, link: '/voice-consultation', accent: 'bg-violet-100 text-violet-700' },
]

export default function Home() {
  const { t } = useLanguage()

  return (
    <PageShell title={t('welcome')}>
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-2xl shadow-emerald-500/10 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">{t('appName')}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">{t('heroTitle')}</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">{t('heroText')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/symptom-checker" className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 font-semibold text-white">{t('getStarted')} <FiArrowRight /></Link>
            <Link to="/about" className="rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200">{t('exploreFeatures')}</Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
            <span className="rounded-full bg-emerald-50 px-3 py-2 dark:bg-emerald-500/10">{t('offlineStatus')}</span>
            <span className="rounded-full bg-sky-50 px-3 py-2 dark:bg-sky-500/10">{t('voiceAssistant')}</span>
            <span className="rounded-full bg-violet-50 px-3 py-2 dark:bg-violet-500/10">{t('notifications')}</span>
          </div>
        </motion.div>

        <VoiceAssistant />
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {cards.map((card) => (
          <DashboardCard key={card.title} {...card} />
        ))}
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <QuickActions />
        <HealthTips />
      </section>
    </PageShell>
  )
}
