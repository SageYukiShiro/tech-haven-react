import { LayoutGrid } from 'lucide-react'

// Category filter tabs. `active` and `onSelect` come from App (lifted state),
// so clicking a tab here changes what <ProductSection> shows below.
export default function CategoryNav({ categories, active, onSelect, stacked = false }) {
  const tabs = [{ id: 'all', navLabel: 'All', icon: LayoutGrid }, ...categories]

  return (
    <nav aria-label="Product categories">
      <ul className={stacked ? 'grid gap-1' : 'flex justify-between gap-2 overflow-x-auto'}>
        {tabs.map(({ id, navLabel, icon: Icon }) => {
          const isActive = id === active
          return (
            <li key={id} className={stacked ? '' : 'flex-1'}>
              <button
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelect(id)}
                className={`flex w-full cursor-pointer items-center gap-2 whitespace-nowrap px-3 py-2.5 text-lg transition ${
                  stacked ? 'justify-start' : 'justify-center'
                } ${isActive ? 'font-semibold text-brand shadow-[inset_0_-3px_0_var(--color-brand)]' : 'hover:text-brand'}`}
              >
                <Icon size={24} strokeWidth={1.5} />
                {navLabel}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
