import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const languageMap = {
  en: 'en-US',
  kn: 'kn-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
  te: 'te-IN',
}

export function useSpeechSynthesis() {
  const { language } = useLanguage()
  const [speaking, setSpeaking] = useState(false)

  const speak = (text) => {
    if (!('speechSynthesis' in window)) return
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = languageMap[language] || 'en-US'
    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => setSpeaking(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  return { speaking, speak }
}
