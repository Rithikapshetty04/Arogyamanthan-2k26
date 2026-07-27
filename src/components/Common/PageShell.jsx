import { motion } from 'framer-motion'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import OfflineStatus from '../OfflineStatus/OfflineStatus'

export default function PageShell({ title, children }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.15),_transparent_40%),linear-gradient(135deg,_rgba(255,255,255,0.95),_rgba(240,253,244,0.95))] text-slate-800 transition-colors dark:bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.2),_transparent_35%),linear-gradient(135deg,_rgba(2,6,23,1),_rgba(15,23,42,0.95))] dark:text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <OfflineStatus />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        </motion.div>
        {children}
      </main>
      <Footer />
    </div>
  )
}
