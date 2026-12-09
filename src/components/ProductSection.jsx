import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from './ProductCard.jsx'
import { img } from '../utils/format.js'

// One category band: big picture on the left, a strip of product cards on the right.
export default function ProductSection({ category, products, quantities, onAdd, wishlist, onToggleLike }) {
  const { id, label, banner } = category
  const strip = useRef(null)
  // Slide the strip by most of its visible width
  const slide = (direction) => strip.current?.scrollBy({ left: direction * strip.current.clientWidth * 0.8, behavior: 'smooth' })
  const arrow = 'absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[#4b1d7a] text-white shadow-md hover:bg-brand'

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

        <div className="relative flex items-center p-3 sm:p-5 lg:p-6">
          <button type="button" aria-label={`Previous ${label}`} onClick={() => slide(-1)} className={`${arrow} left-1 sm:left-3`}><ChevronLeft size={20} /></button>
          <button type="button" aria-label={`Next ${label}`} onClick={() => slide(1)} className={`${arrow} right-1 sm:right-3`}><ChevronRight size={20} /></button>
          <div ref={strip} className="flex w-full snap-x snap-mandatory overflow-x-auto rounded-3xl bg-white shadow-sm [scrollbar-width:none]">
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
