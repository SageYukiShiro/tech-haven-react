import { useCallback, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ProductSection from './components/ProductSection.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Footer from './components/Footer.jsx'
import { categories, products } from './data/products.js'

export default function App() {
  // State that several components need lives here (lifting state up)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [cart, setCart] = useState([]) // [{ id, qty }]
  const [cartOpen, setCartOpen] = useState(false)
  const [order, setOrder] = useState(null) // { count, total } after checking out
  const [wishlist, setWishlist] = useState([]) // ids of hearted products

  const selectCategory = (id) => {
    setActiveCategory(id)
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  // ---- cart actions (always build a new array, never mutate state) ----
  const addToCart = (id) => {
    setOrder(null)
    setCart((current) =>
      current.some((line) => line.id === id)
        ? current.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line))
        : [...current, { id, qty: 1 }],
    )
  }

  const changeQty = (id, delta) =>
    setCart((current) =>
      current.map((line) => (line.id === id ? { ...line, qty: Math.max(1, line.qty + delta) } : line)),
    )

  const removeFromCart = (id) => setCart((current) => current.filter((line) => line.id !== id))

  const toggleLike = (id) =>
    setWishlist((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]))

  const closeCart = useCallback(() => setCartOpen(false), [])

  // ---- derived values: computed from state each render, not stored ----
  const cartItems = cart.map((line) => ({ ...products.find((product) => product.id === line.id), qty: line.qty }))
  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0)
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const quantities = Object.fromEntries(cart.map((line) => [line.id, line.qty]))

  const checkout = () => {
    setOrder({ count: cartCount, total: cartTotal })
    setCart([])
  }

  // Filter the data first, then render whatever is left with .map()
  const query = search.trim().toLowerCase()
  const sections = categories
    .filter((category) => activeCategory === 'all' || category.id === activeCategory)
    .map((category) => ({
      category,
      items: products.filter(
        (product) => product.category === category.id && product.name.toLowerCase().includes(query),
      ),
    }))
    .filter((section) => section.items.length > 0)

  const clearFilters = () => {
    setSearch('')
    setActiveCategory('all')
  }

  return (
    <div id="top">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        search={search}
        onSearchChange={setSearch}
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={selectCategory}
      />
      <Hero onShop={selectCategory} />

      <main id="shop" className="scroll-mt-32">
        {sections.map(({ category, items }) => (
          <ProductSection key={category.id} category={category} products={items} quantities={quantities} onAdd={addToCart} wishlist={wishlist} onToggleLike={toggleLike} />
        ))}

        {sections.length === 0 && (
          <div className="mx-auto my-16 max-w-md px-4 text-center">
            <p className="font-pixel text-xl">NO MATCHES</p>
            <p className="mt-2 text-neutral-600">
              Nothing found for “{search}”{activeCategory !== 'all' && ' in this category'}. Try another keyword.
            </p>
            <button type="button" onClick={clearFilters} className="mt-4 cursor-pointer bg-brand px-5 py-2 font-semibold text-white shadow-pixel">
              Clear search &amp; filters
            </button>
          </div>
        )}
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        total={cartTotal}
        order={order}
        onClose={closeCart}
        onChangeQty={changeQty}
        onRemove={removeFromCart}
        onCheckout={checkout}
        onDismissOrder={() => {
          setOrder(null)
          setCartOpen(false)
        }}
      />
    </div>
  )
}
