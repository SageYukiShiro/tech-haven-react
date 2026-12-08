import Navbar from './components/Navbar.jsx'
import ProductSection from './components/ProductSection.jsx'
import Footer from './components/Footer.jsx'
import { categories, products } from './data/products.js'

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main id="shop">
        {categories.map((category) => (
          <ProductSection
            key={category.id}
            category={category}
            products={products.filter((product) => product.category === category.id)}
          />
        ))}
      </main>
      <Footer />
    </div>
  )
}
