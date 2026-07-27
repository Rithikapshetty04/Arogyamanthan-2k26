import { motion } from 'framer-motion'
import { FiShield } from 'react-icons/fi'

export default function HealthRecordCard({ title, details }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-emerald-100 p-2 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
          <FiShield size={20} />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">{details}</p>
        </div>
      </div>
    </motion.div>
  )
}
