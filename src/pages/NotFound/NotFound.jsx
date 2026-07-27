import { Link } from 'react-router-dom'
import PageShell from '../../components/Common/PageShell'

export default function NotFound() {
  return (
    <PageShell title="Page not found">
      <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 text-center shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">404</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">The path you requested is unavailable. Return home and continue your care journey.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-emerald-600 px-5 py-3 font-semibold text-white">Go Home</Link>
      </div>
    </PageShell>
  )
}
