import { useState } from 'react'
import { motion } from 'framer-motion'
import PageShell from '../../components/Common/PageShell'
import { useLanguage } from '../../context/LanguageContext'
import { assessSymptoms } from '../../services/symptomAssessment'
import { runSymptomEngine } from '../../ai/symptomEngine'
import { analyzeRisk } from '../../ai/riskAnalysis'
import { generateRecommendation } from '../../ai/healthRecommendation'

export default function SymptomChecker() {
  const { t } = useLanguage()

  const symptoms = [
    { label: t('symptomFever'), weight: 2 },
    { label: t('symptomCough'), weight: 1 },
    { label: t('symptomChestTightness'), weight: 3 },
    { label: t('symptomFatigue'), weight: 2 },
  ]
  const symptomQuestions = [t('symptomQuestion1'), t('symptomQuestion2'), t('symptomQuestion3')]
  const [selected, setSelected] = useState([])
  const [step, setStep] = useState(0)

  const toggleSymptom = (symptom) => {
    setSelected((prev) => (prev.includes(symptom) ? prev.filter((item) => item !== symptom) : [...prev, symptom]))
  }

  const handleSubmit = () => {
    setStep(1)
  }

  const result = assessSymptoms(selected)
  const engineResult = runSymptomEngine(selected)
  const risk = analyzeRisk(selected)
  const recommendation = generateRecommendation(risk)

  return (
    <PageShell title={t('symptomChecker')}>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">{symptomQuestions[step]}</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {symptoms.map((symptom) => (
              <button key={symptom.label} onClick={() => toggleSymptom(symptom)} className={`rounded-2xl border px-4 py-3 text-left text-sm font-medium ${selected.includes(symptom) ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10' : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200'}`}>
                {symptom.label}
              </button>
            ))}
          </div>
          <button onClick={handleSubmit} className="mt-6 rounded-full bg-emerald-600 px-5 py-3 font-semibold text-white">{t('assessSymptomsButton')}</button>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{t('symptomAnalysis')}</h3>
          <div className="mt-5 space-y-3">
            <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-950 dark:text-slate-200">{result}</p>
            <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-950 dark:text-slate-200">{t('aiEngineLabel')}: {engineResult}</p>
            <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-950 dark:text-slate-200">{t('riskLevelLabel')}: {risk}</p>
            <p className="rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{t('recommendationLabel')}: {recommendation}</p>
          </div>
        </motion.div>
      </div>
    </PageShell>
  )
}
