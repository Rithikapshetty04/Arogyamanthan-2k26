import PageShell from '../../components/Common/PageShell'
import { useLanguage } from '../../context/LanguageContext'

export default function FAQ() {
  const { t } = useLanguage()
  return (
    <PageShell title={t('faq')}>
      <div className="space-y-4">
        {[
          ['How does MediVerse help?', 'It combines AI symptom guidance, reminders, secure records, and voice support into one experience.'],
          ['Can I use it offline?', 'Yes. Core features and records are available while offline and sync when connected.'],
          ['Is the app accessible?', 'The interface supports large text, high contrast, and keyboard-friendly controls.'],
        ].map(([question, answer]) => (
          <div key={question} className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
            <h3 className="font-semibold text-slate-900 dark:text-white">{question}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{answer}</p>
          </div>
        ))}
      </div>
    </PageShell>
  )
}
