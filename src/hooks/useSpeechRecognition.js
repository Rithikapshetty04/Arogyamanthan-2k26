import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const languageMap = {
  en: 'en-US',
  kn: 'kn-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
  te: 'te-IN',
}

export function useSpeechRecognition() {
  const { language } = useLanguage()
  const [transcript, setTranscript] = useState('')
  const [listening, setListening] = useState(false)
  const [error, setError] = useState('')
  const recognitionRef = useRef(null)

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      setError('Speech recognition is not supported in this browser.')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = languageMap[language] || navigator.language || 'en-US'

    recognition.onresult = (event) => {
      const text = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(' ')
      setTranscript(text)
    }

    recognition.onerror = (event) => {
      setListening(false)
      if (event.error === 'not-allowed') {
        setError('Microphone permission was denied. Please allow microphone access and try again.')
      } else {
        setError(`Speech recognition error: ${event.error}`)
      }
    }
    recognition.onstart = () => setListening(true)
    recognition.onend = () => setListening(false)

    recognitionRef.current = recognition

    return () => {
      recognition.stop()
      recognitionRef.current = null
    }
  }, [language])

  const startListening = async () => {
    if (!recognitionRef.current) return
    setError('')
    setTranscript('')
    setListening(true)

    try {
      if (navigator.mediaDevices?.getUserMedia) {
        await navigator.mediaDevices.getUserMedia({ audio: true })
      }
      recognitionRef.current.start()
    } catch {
      setListening(false)
      setError('Microphone access was blocked. Please allow microphone access in your browser and try again.')
    }
  }

  const stopListening = () => {
    recognitionRef.current?.stop()
    setListening(false)
  }

  const resetTranscript = () => setTranscript('')

  return { transcript, listening, error, startListening, stopListening, resetTranscript }
}
