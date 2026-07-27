import PageShell from '../../components/Common/PageShell'
import HealthRecordCard from '../../components/HealthRecordCard/HealthRecordCard'
import { useLanguage } from '../../context/LanguageContext'

export default function HealthLocker() {
  const { t } = useLanguage()
  return (
    <PageShell title={t('healthLocker')}>
      <div className="grid gap-6 lg:grid-cols-2">
        <HealthRecordCard title="Vaccination Card" details="Last updated 2 weeks ago" />
        <HealthRecordCard title="Allergy Profile" details="Pollen and shellfish" />
        <HealthRecordCard title="Prescriptions" details="Stored securely offline" />
        <HealthRecordCard title="Lab Results" details="Ready for your next consult" />
      </div>
    </PageShell>
  )
}
