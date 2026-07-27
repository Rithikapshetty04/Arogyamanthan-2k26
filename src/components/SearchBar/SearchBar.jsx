import { FiSearch } from 'react-icons/fi'

export default function SearchBar() {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
      <FiSearch className="text-slate-500" />
      <input className="w-full bg-transparent outline-none" placeholder="Search wellness topics" />
    </label>
  )
}
