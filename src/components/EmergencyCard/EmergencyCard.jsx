import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiAlertTriangle } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

export default function EmergencyCard() {
  const { t } = useLanguage()
  const [status, setStatus] = useState('')

  const openNearestHospital = () => {
    if (!navigator.geolocation) {
      setStatus('Geolocation is not supported on this device.')
      return
    }

    setStatus('Finding your location...')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        const mapsUrl = `https://www.google.com/maps/search/hospitals+near+me/@${latitude},${longitude},13z`
        window.open(mapsUrl, '_blank', 'noopener,noreferrer')
        setStatus('Opening nearby hospitals in maps...')
      },
      () => {
        setStatus('Location access was denied. Please allow location access to find nearby hospitals.')
      },
    )
  }

  return (
    <motion.article initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-rose-200 bg-gradient-to-br from-rose-500 to-orange-500 p-6 text-white shadow-2xl shadow-rose-500/20">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white/20 p-3">
          <FiAlertTriangle size={22} />
        </div>
        <div>
          <h3 className="text-xl font-semibold">{t('emergencyTitle')}</h3>
          <p className="text-sm text-rose-50">{t('emergencyText')}</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button onClick={openNearestHospital} className="rounded-full bg-white px-4 py-2 font-semibold text-rose-600">
          Find nearest hospital
        </button>
        <Link to="/emergency" className="inline-flex rounded-full border border-white/40 px-4 py-2 font-semibold text-white">
          {t('contactSupport')}
        </Link>
      </div>
      {status && <p className="mt-3 text-sm text-rose-50">{status}</p>}
    </motion.article>
  )
}
