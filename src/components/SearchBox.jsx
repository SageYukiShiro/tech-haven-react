import { useId } from 'react'
import { Search, X } from 'lucide-react'

// A controlled input: the text lives in the parent (App), so the same search
// can be shown in the desktop bar and in the mobile menu at the same time.
export default function SearchBox({ value, onChange, className = '' }) {
  const inputId = useId() // unique per instance, because this box can appear twice on screen
  return (
    <form role="search" onSubmit={(event) => event.preventDefault()} className={`flex ${className}`}>
      <label className="sr-only" htmlFor={inputId}>
        Search products
      </label>
      <div className="relative flex flex-1 items-center bg-panel">
        <Search size={20} className="pointer-events-none absolute left-3 text-neutral-600" />
        <input
          id={inputId}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search Product(s)"
          autoComplete="off"
          className="w-full bg-transparent py-2.5 pl-10 pr-9 font-semibold outline-none placeholder:text-neutral-500 [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
          <button type="button" aria-label="Clear search" onClick={() => onChange('')} className="absolute right-2 cursor-pointer text-neutral-600 hover:text-brand">
            <X size={18} />
          </button>
        )}
      </div>
      <button type="submit" className="cursor-pointer bg-brand px-5 font-semibold text-white hover:bg-[#8a0fd6] sm:px-7">
        Search
      </button>
    </form>
  )
}
