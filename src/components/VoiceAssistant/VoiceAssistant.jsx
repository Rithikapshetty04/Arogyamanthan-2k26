import { motion } from 'framer-motion'
import { FiMic, FiVolume2, FiClock } from 'react-icons/fi'
import { useVoice } from '../../context/VoiceContext'
import { useLanguage } from '../../context/LanguageContext'

export default function VoiceAssistant() {
  const { conversation, listening, speaking, transcript, startListening, stopListening, resetTranscript, handleVoiceCommand } = useVoice()
  const { t } = useLanguage()

  return (
    <section className="rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-500 to-sky-500 p-6 text-white shadow-2xl shadow-emerald-500/20">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-emerald-100">{t('voiceAssistant')}</p>
          <h3 className="mt-2 text-2xl font-semibold">{t('voiceResponse')}</h3>
        </div>
        <div className={`rounded-full border border-white/30 p-3 ${listening ? 'animate-pulse bg-white/20' : ''}`}>
          <FiMic size={24} />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button onClick={() => (listening ? stopListening() : startListening())} className="rounded-full bg-white px-5 py-3 font-semibold text-emerald-700 shadow-lg">
          {listening ? t('stopListening') : t('startListening')}
        </button>
        <button onClick={() => handleVoiceCommand('Emergency')} className="rounded-full border border-white/40 px-5 py-3 font-semibold text-white">
          {t('emergencyTitle')}
        </button>
        <button onClick={resetTranscript} className="rounded-full border border-white/40 px-5 py-3 font-semibold text-white">
          {t('clear')}
        </button>
      </div>

      <div className="mt-6 rounded-2xl bg-white/20 p-4 backdrop-blur">
        <p className="text-sm text-emerald-50">{t('voiceHint')}</p>
        <p className="mt-3 text-lg font-medium">{transcript || t('voicePromptPlaceholder')}</p>
      </div>

      <div className="mt-6 space-y-3">
        {conversation.slice(-3).map((item, index) => (
          <motion.div key={index} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-3 rounded-2xl bg-white/15 p-3">
            <FiClock className="mt-1 shrink-0" />
            <div>
              <p className="text-sm font-medium text-white">{item.role === 'assistant' ? t('voiceAssistant') : t('youLabel')}</p>
              <p className="text-sm text-emerald-50">{item.content}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
