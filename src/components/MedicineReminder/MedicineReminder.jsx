import { useState } from 'react'
import { FiBell } from 'react-icons/fi'
import { useLanguage } from '../../context/LanguageContext'

export default function MedicineReminder() {
  const [reminders, setReminders] = useState(['Morning vitamins', 'Blood pressure check'])
  const { t } = useLanguage()

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-sky-100 p-3 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300">
          <FiBell size={22} />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{t('medicineReminder')}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Stay on track with gentle reminders.</p>
        </div>
      </div>
      <ul className="mt-5 space-y-3">
        {reminders.map((item) => (
          <li key={item} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">{item}</li>
        ))}
      </ul>
    </section>
  )
}
