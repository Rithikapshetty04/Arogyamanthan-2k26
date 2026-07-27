import { FiHeart } from 'react-icons/fi'
import { useLanguage } from '../../context/LanguageContext'

const tips = [
  'Hydrate regularly to support energy and recovery.',
  'Take short movement breaks every hour while working.',
  'Keep your environment calm and stress-free whenever possible.',
]

export default function HealthTips() {
  const { t } = useLanguage()
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-rose-100 p-3 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
          <FiHeart size={22} />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{t('tipsTitle')}</h3>
        </div>
      </div>
      <ul className="mt-5 space-y-3">
        {tips.map((tip) => (
          <li key={tip} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">{tip}</li>
        ))}
      </ul>
    </section>
  )
}
