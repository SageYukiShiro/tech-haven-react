import { ShoppingBag } from 'lucide-react'
import { img } from '../utils/format.js'

export default function Navbar({ cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="h-3.5 bg-brand" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
        <a href="#top" className="shrink-0">
          <img
            src={img('logo.png')}
            alt="Tech Haven — the tech store for both newbies and enthusiasts"
            className="h-12 w-auto md:h-16"
          />
        </a>

        <button type="button" aria-label="Open cart" className="relative cursor-pointer p-1 hover:text-brand">
          <ShoppingBag size={30} strokeWidth={1.5} />
          {cartCount > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
