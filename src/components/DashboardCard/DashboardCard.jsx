import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

export default function DashboardCard({ title, description, icon: Icon, link, accent }) {
  const { t } = useLanguage()
  return (
    <motion.article whileHover={{ y: -6, scale: 1.01 }} className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-[0_20px_60px_-24px_rgba(15,23,42,0.3)] backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <div className={`inline-flex rounded-2xl p-3 ${accent}`}>
        <Icon size={22} />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
      <Link to={link} className="mt-5 inline-flex items-center text-sm font-semibold text-emerald-600">
        {t('explore')} →
      </Link>
    </motion.article>
  )
}
