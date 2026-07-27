import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Loading from './components/Loading/Loading'
import { LanguageProvider } from './context/LanguageContext'
import { OfflineProvider } from './context/OfflineContext'
import { ThemeProvider } from './context/ThemeContext'
import { VoiceProvider } from './context/VoiceContext'

const Home = lazy(() => import('./pages/Home/Home'))
const SymptomChecker = lazy(() => import('./pages/SymptomChecker/SymptomChecker'))
const VoiceConsultation = lazy(() => import('./pages/VoiceConsultation/VoiceConsultation'))
const MedicineReminder = lazy(() => import('./pages/MedicineReminder/MedicineReminder'))
const HealthLocker = lazy(() => import('./pages/HealthLocker/HealthLocker'))
const Emergency = lazy(() => import('./pages/Emergency/Emergency'))
const Settings = lazy(() => import('./pages/Settings/Settings'))
const About = lazy(() => import('./pages/About/About'))
const Contact = lazy(() => import('./pages/Contact/Contact'))
const FAQ = lazy(() => import('./pages/FAQ/FAQ'))
const Privacy = lazy(() => import('./pages/Privacy/Privacy'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ThemeProvider>
          <OfflineProvider>
            <VoiceProvider>
              <Suspense fallback={<Loading />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/symptom-checker" element={<SymptomChecker />} />
                  <Route path="/voice-consultation" element={<VoiceConsultation />} />
                  <Route path="/medicine-reminder" element={<MedicineReminder />} />
                  <Route path="/health-locker" element={<HealthLocker />} />
                  <Route path="/emergency" element={<Emergency />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </VoiceProvider>
          </OfflineProvider>
        </ThemeProvider>
      </LanguageProvider>
    </BrowserRouter>
  )
}

export default App
