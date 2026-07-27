import PageShell from '../../components/Common/PageShell'
import VoiceAssistant from '../../components/VoiceAssistant/VoiceAssistant'
import { useLanguage } from '../../context/LanguageContext'

export default function VoiceConsultation() {
  const { t } = useLanguage()
  return (
    <PageShell title={t('voiceConsultation')}>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <VoiceAssistant />
        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Voice navigation</h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Use voice commands like “home”, “symptoms”, “emergency”, or “settings” for hands-free navigation.</p>
          <ul className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-200">
            <li className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">Navigate quickly without touching the screen.</li>
            <li className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">Large buttons and high contrast support elderly users.</li>
            <li className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">Speech feedback keeps the experience clear and reassuring.</li>
          </ul>
        </div>
      </div>
    </PageShell>
  )
}
