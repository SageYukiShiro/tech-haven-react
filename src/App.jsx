import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ProductSection from './components/ProductSection.jsx'
import Footer from './components/Footer.jsx'
import { categories, products } from './data/products.js'

export default function App() {
  // State that several components need lives here (lifting state up)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const selectCategory = (id) => {
    setActiveCategory(id)
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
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
        search={search}
        onSearchChange={setSearch}
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={selectCategory}
      />
      <Hero onShop={selectCategory} />

      <main id="shop" className="scroll-mt-32">
        {sections.map(({ category, items }) => (
          <ProductSection key={category.id} category={category} products={items} />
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
    </div>
  )
}
