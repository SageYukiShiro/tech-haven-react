import ProductCard from './ProductCard.jsx'
import { img } from '../utils/format.js'

// One category band: big picture on the left, a strip of product cards on the right.
export default function ProductSection({ category, products, quantities, onAdd, wishlist, onToggleLike }) {
  const { id, label, banner } = category

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="my-6 scroll-mt-32 lg:my-10">
      <div className="grid grid-cols-1 bg-panel md:grid-cols-[17rem_minmax(0,1fr)] lg:grid-cols-[22rem_minmax(0,1fr)]">
        <div className="relative overflow-hidden">
          <img src={img(banner)} alt="" className="h-44 w-full object-cover md:h-full" />
          <h2
            id={`${id}-title`}
            className="absolute inset-x-0 bottom-0 bg-black/45 px-4 py-2 text-2xl font-semibold text-[#cdb2ff]"
          >
            {label}
          </h2>
        </div>

        <div className="flex items-center p-3 sm:p-5 lg:p-6">
          <div className="flex w-full snap-x snap-mandatory overflow-x-auto rounded-3xl bg-white shadow-sm [scrollbar-width:none]">
            {/* .map() turns the array of product objects into cards; key must be unique */}
            {products.map((product) => (
              <ProductCard key={product.id} product={product} quantityInCart={quantities[product.id] ?? 0} onAdd={onAdd} liked={wishlist.includes(product.id)} onToggleLike={onToggleLike} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
