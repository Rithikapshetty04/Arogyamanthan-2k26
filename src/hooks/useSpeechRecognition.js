import { useEffect, useState } from 'react'

export function useSpeechRecognition() {
  const [transcript, setTranscript] = useState('')
  const [listening, setListening] = useState(false)

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event) => {
      const text = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(' ')
      setTranscript(text)
    }

    recognition.onstart = () => setListening(true)
    recognition.onend = () => setListening(false)

    return () => recognition.stop()
  }, [])

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) return
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = 'en-US'
    recognition.onresult = (event) => {
      const text = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join(' ')
      setTranscript(text)
    }
    recognition.onstart = () => setListening(true)
    recognition.onend = () => setListening(false)
    recognition.start()
  }

  const stopListening = () => setListening(false)
  const resetTranscript = () => setTranscript('')

  return { transcript, listening, startListening, stopListening, resetTranscript }
}
