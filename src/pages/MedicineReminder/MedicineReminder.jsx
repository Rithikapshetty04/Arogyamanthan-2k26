import PageShell from '../../components/Common/PageShell'
import MedicineReminderComponent from '../../components/MedicineReminder/MedicineReminder'
import { useLanguage } from '../../context/LanguageContext'

export default function MedicineReminderPage() {
  const { t } = useLanguage()
  return (
    <PageShell title={t('medicineReminder')}>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <MedicineReminderComponent />
        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Reminder settings</h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Set medication times and receive gentle alerts even when offline.</p>
        </div>
      </div>
    </PageShell>
  )
}
