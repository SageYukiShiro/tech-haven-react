import { useState } from 'react'
import { Archive, Menu, MessageCircle, ShoppingBag, User, X } from 'lucide-react'
import SearchBox from './SearchBox.jsx'
import CategoryNav from './CategoryNav.jsx'
import { img } from '../utils/format.js'

export default function Navbar({ cartCount = 0, onCartClick, search, onSearchChange, categories, activeCategory, onSelectCategory, user, onLogout }) {
  // toggle state: is the mobile menu open?
  const [menuOpen, setMenuOpen] = useState(false)

  const selectAndClose = (id) => {
    onSelectCategory(id)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="h-3.5 bg-brand" />

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2 md:gap-8">
        <a href="#top" className="shrink-0">
          <img src={img('logo.png')} alt="Tech Haven — the tech store for both newbies and enthusiasts" className="h-12 w-auto md:h-16" />
        </a>

        <SearchBox value={search} onChange={onSearchChange} className="hidden flex-1 md:flex" />

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <a href={user ? '#orders' : '#login'} aria-label="My orders" className="hover:text-brand"><Archive size={30} strokeWidth={1.5} /></a>
          <a href="#support" aria-label="Customer support" className="hover:text-brand"><MessageCircle size={30} strokeWidth={1.5} /></a>
          <a href={user ? '#orders' : '#login'} aria-label="Account" className="hover:text-brand"><User size={30} strokeWidth={1.5} /></a>
          {user && <button type="button" onClick={onLogout} className="cursor-pointer text-sm font-semibold hover:text-brand">Log out</button>}

          <button type="button" onClick={onCartClick} aria-label={`Open cart, ${cartCount} items`} className="relative cursor-pointer p-1 hover:text-brand">
            <ShoppingBag size={30} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">{cartCount}</span>
            )}
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="cursor-pointer p-1 hover:text-brand md:hidden"
          >
            {menuOpen ? <X size={30} strokeWidth={1.5} /> : <Menu size={30} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* desktop category bar */}
      <div className="hidden border-y border-neutral-200 md:block">
        <div className="mx-auto max-w-7xl px-4">
          <CategoryNav categories={categories} active={activeCategory} onSelect={onSelectCategory} />
        </div>
      </div>

      {/* mobile menu: search + categories */}
      {menuOpen && (
        <div id="mobile-menu" className="grid gap-3 border-t border-neutral-200 px-4 pb-4 pt-3 md:hidden">
          <SearchBox value={search} onChange={onSearchChange} />
          <CategoryNav categories={categories} active={activeCategory} onSelect={selectAndClose} stacked />
        </div>
      )}
    </header>
  )
}
