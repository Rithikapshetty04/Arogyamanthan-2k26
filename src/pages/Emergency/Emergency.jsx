import PageShell from '../../components/Common/PageShell'
import EmergencyCard from '../../components/EmergencyCard/EmergencyCard'
import { useLanguage } from '../../context/LanguageContext'
import { getEmergencyContacts } from '../../services/emergencyService'

export default function Emergency() {
  const { t } = useLanguage()
  const contacts = getEmergencyContacts()
  return (
    <PageShell title={t('emergency')}>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <EmergencyCard />
        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Emergency contacts</h2>
          <ul className="mt-5 space-y-3">
            {contacts.map((contact) => (
              <li key={contact.name} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">{contact.name}: {contact.number}</li>
            ))}
          </ul>
        </div>
      </div>
    </PageShell>
  )
}
