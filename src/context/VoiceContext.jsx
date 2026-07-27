import { createContext, useContext, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from './LanguageContext'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis'

const VoiceContext = createContext(null)

export function VoiceProvider({ children }) {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [conversation, setConversation] = useState([
    { role: 'assistant', content: t('assistantGreeting') },
  ])
  const [lastCommand, setLastCommand] = useState('')
  const { transcript, listening, startListening, stopListening, resetTranscript } = useSpeechRecognition()
  const { speak, speaking } = useSpeechSynthesis()

  const handleVoiceCommand = (command) => {
    const normalized = command.toLowerCase()
    if (normalized.includes('home')) navigate('/')
    if (normalized.includes('symptom')) navigate('/symptom-checker')
    if (normalized.includes('reminder')) navigate('/medicine-reminder')
    if (normalized.includes('locker')) navigate('/health-locker')
    if (normalized.includes('emergency')) navigate('/emergency')
    if (normalized.includes('settings')) navigate('/settings')
    if (normalized.includes('about')) navigate('/about')
    if (normalized.includes('contact')) navigate('/contact')
    setLastCommand(command)
    setConversation((prev) => [...prev, { role: 'user', content: command }])
    speak(`${t('voiceHeardPrefix')} ${command}`)
  }

  const addMessage = (content, role = 'assistant') => {
    setConversation((prev) => [...prev, { role, content }])
  }

  const value = useMemo(() => ({
    conversation,
    lastCommand,
    listening,
    speaking,
    transcript,
    startListening,
    stopListening,
    resetTranscript,
    handleVoiceCommand,
    addMessage,
  }), [conversation, lastCommand, listening, speaking, transcript, startListening, stopListening, resetTranscript])

  return <VoiceContext.Provider value={value}>{children}</VoiceContext.Provider>
}

export function useVoice() {
  return useContext(VoiceContext)
}
