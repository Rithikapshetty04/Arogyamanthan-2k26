import { useEffect, useState } from 'react'
import { FiMic, FiMicOff, FiSearch } from 'react-icons/fi'
import { useLanguage } from '../../context/LanguageContext'
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition'

export default function SearchBar() {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const { transcript, listening, error, startListening, stopListening } = useSpeechRecognition()

  const featureCatalog = [
    { title: t('featureSymptomChecker'), keywords: ['symptom', 'fever', 'cough', 'pain'] },
    { title: t('featureVoiceConsultation'), keywords: ['voice', 'speak', 'talk', 'consult'] },
    { title: t('featureMedicineReminder'), keywords: ['reminder', 'medication', 'pill', 'medicine'] },
    { title: t('featureHealthLocker'), keywords: ['records', 'locker', 'history', 'file'] },
    { title: t('featureEmergencyHelp'), keywords: ['emergency', 'urgent', 'help'] },
  ]

  useEffect(() => {
    if (transcript) {
      setQuery(transcript)
      setResults(searchCatalog(transcript, featureCatalog))
    }
  }, [transcript, featureCatalog])

  const handleSearch = () => {
    setResults(searchCatalog(query, featureCatalog))
  }

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-4 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
      <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-950">
        <FiSearch className="text-slate-500" />
        <input
          className="w-full bg-transparent outline-none"
          placeholder={t('searchPlaceholder')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label={t('searchPlaceholder')}
        />
        <button
          type="button"
          onClick={() => (listening ? stopListening() : startListening())}
          className="rounded-full bg-emerald-600 p-2 text-white"
          aria-label="Use microphone"
        >
          {listening ? <FiMicOff /> : <FiMic />}
        </button>
      </label>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleSearch}
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
        >
          {t('searchButton')}
        </button>
        {transcript ? <span className="text-sm text-slate-600 dark:text-slate-300">{t('capturedSpeech')}: {transcript}</span> : <span className="text-sm text-slate-500">{t('micHint')}</span>}
      </div>

      {error && <p className="mt-3 text-sm text-rose-600 dark:text-rose-400">{error}</p>}

      {results.length > 0 && (
        <div className="mt-4 space-y-2">
          {results.map((item) => (
            <div key={item.title} className="rounded-2xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-500/10 dark:text-emerald-300">
              {item.title}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function searchCatalog(term, catalog) {
  const query = term.toLowerCase()
  return catalog.filter((item) => item.keywords.some((keyword) => query.includes(keyword)))
}
