import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import CategoryPage from './components/CategoryPage.jsx'
import ProductSection from './components/ProductSection.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Footer from './components/Footer.jsx'
import AuthPage from './components/AuthPage.jsx'
import InfoPage from './components/InfoPage.jsx'
import Checkout from './components/Checkout.jsx'
import Account from './components/Account.jsx'
import Chat from './components/Chat.jsx'
import Orders from './components/Orders.jsx'
import { pages } from './data/pages.js'
import { categories, products } from './data/products.js'

export default function App() {
  // State that several components need lives here (lifting state up)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [cart, setCart] = useState([]) // [{ id, qty }]
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlist, setWishlist] = useState([]) // ids of hearted products

  const [users, setUsers] = useState([{ name: 'Demo User', email: 'demo@techhaven.com', password: 'password123' }])
  const [user, setUser] = useState(null)
  const [messages, setMessages] = useState({}) // { adminId: [{ id, from, text }] }
  const [orders, setOrders] = useState([])
  const [page, setPage] = useState(window.location.hash.slice(1))

  // Simple page switching with the URL hash, so the Back button works
  useEffect(() => {
    const onHash = () => {
      setPage(window.location.hash.slice(1))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const go = (to) => { window.location.hash = to }
  const login = (found) => { setUser(found); go(cart.length ? 'checkout' : 'top') }
  const signup = (newUser) => { setUsers([...users, newUser]); login(newUser) }
  const updateUser = (patch) => {
    setUser({ ...user, ...patch })
    setUsers(users.map((u) => (u.email === user.email ? { ...u, ...patch } : u)))
  }
  const deleteAccount = () => {
    setUsers(users.filter((u) => u.email !== user.email))
    logout()
  }
  const sendMessage = (adminId, text) => {
    const add = (from, body) => setMessages((m) => ({ ...m, [adminId]: [...(m[adminId] ?? []), { id: crypto.randomUUID(), from, text: body }] }))
    add('me', text)
    // Demo only: there is no real admin, so an automatic reply comes back
    setTimeout(() => add('admin', 'Thanks for reaching out! (Automated reply) A team member will respond within 24–48 hours.'), 800)
  }
  const logout = () => { setUser(null); setOrders([]); setCart([]); setMessages({}); go('top') }

  const selectCategory = (id) => {
    go('top')
    setActiveCategory(id)
    setTimeout(() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  // ---- cart actions (always build a new array, never mutate state) ----
  const addToCart = (id) => {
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
    setCartOpen(false)
    go(user ? 'checkout' : 'login')
  }

  const placeOrder = (details) => {
    setOrders([{ id: Date.now(), items: cartItems, total: cartTotal, status: 'To ship', ...details }, ...orders])
    setCart([])
    go('orders')
  }

  const cancelOrder = (id) => setOrders(orders.map((o) => (o.id === id ? { ...o, status: 'Cancelled' } : o)))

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
        onSearchChange={(value) => { setSearch(value); if (page && page !== 'shop') go('top') }}
        user={user}
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={selectCategory}
      />
      {page === 'checkout' && user ? (
        <Checkout items={cartItems} total={cartTotal} onPlaceOrder={placeOrder} />
      ) : page.startsWith('account') && user ? (
        <Account section={page.split('-')[1] ?? 'profile'} user={user} orders={orders} onUpdate={updateUser} onLogout={logout} onDelete={deleteAccount} />
      ) : page === 'chat' && user ? (
        <Chat messages={messages} onSend={sendMessage} />
      ) : page === 'orders' && user ? (
        <Orders orders={orders} onCancel={cancelOrder} />
      ) : pages[page] ? (
        <InfoPage {...pages[page]} />
      ) : (
        <>
      {activeCategory !== 'all' || query ? (
        <CategoryPage
          key={`${activeCategory}-${query}`}
          category={categories.find((c) => c.id === activeCategory)}
          categories={categories}
          products={products.filter((p) => (activeCategory === 'all' || p.category === activeCategory) && p.name.toLowerCase().includes(query))}
          quantities={quantities}
          onAdd={addToCart}
          wishlist={wishlist}
          onToggleLike={toggleLike}
        />
      ) : (
        <>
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
        </>
      )}

        </>
      )}

      <Footer />

      {(page === 'login' || page === 'signup') && (
        <AuthPage key={page} mode={page} users={users} onSignup={signup} onLogin={login} />
      )}

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        total={cartTotal}
        onClose={closeCart}
        onChangeQty={changeQty}
        onRemove={removeFromCart}
        onCheckout={checkout}
      />
    </div>
  )
}
