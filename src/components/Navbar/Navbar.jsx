import { motion } from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'
import { FiMenu, FiMoon, FiSun, FiMic, FiVolume2 } from 'react-icons/fi'
import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { useTheme } from '../../context/ThemeContext'
import { useVoice } from '../../context/VoiceContext'

const navItems = [
  { to: '/', label: 'home' },
  { to: '/symptom-checker', label: 'symptomChecker' },
  { to: '/voice-consultation', label: 'voiceConsultation' },
  { to: '/medicine-reminder', label: 'medicineReminder' },
  { to: '/health-locker', label: 'healthLocker' },
  { to: '/emergency', label: 'emergency' },
  { to: '/settings', label: 'settings' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()
  const { theme, setTheme } = useTheme()
  const { startListening, speaking, stopListening, listening, handleVoiceCommand } = useVoice()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-xl font-semibold text-slate-900 dark:text-white">
          <div className="rounded-2xl bg-emerald-500 p-2 text-white shadow-lg shadow-emerald-500/30">
            <FiMic size={18} />
          </div>
          <span>{t('appName')}</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `text-sm font-medium ${isActive ? 'text-emerald-600' : 'text-slate-600 dark:text-slate-300'}`}>
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="rounded-full border border-slate-300 p-2 text-slate-700 dark:border-slate-700 dark:text-slate-200" aria-label="Toggle theme">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <button onClick={() => (listening ? stopListening() : startListening())} className="rounded-full bg-emerald-600 p-2 text-white" aria-label="Voice control">
            <FiVolume2 />
          </button>
          <button onClick={() => setOpen((prev) => !prev)} className="rounded-full border border-slate-300 p-2 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200" aria-label="Open menu">
            <FiMenu />
          </button>
        </div>
      </div>

      {open && (
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200" onClick={() => setOpen(false)}>
                {t(item.label)}
              </NavLink>
            ))}
            <button onClick={() => handleVoiceCommand('home')} className="rounded-xl bg-emerald-600 px-3 py-2 text-left text-sm font-medium text-white">
              {t('voiceAssistant')}
            </button>
          </div>
        </motion.div>
      )}
    </header>
  )
}
