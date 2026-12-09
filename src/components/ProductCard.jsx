import { Heart } from 'lucide-react'
import { formatPeso, img } from '../utils/format.js'

// Props are destructured in the parameter list. The parent hands down one product,
// how many are already in the cart, whether it is wishlisted, and the functions to call
// when the buttons are clicked.
export default function ProductCard({ product, quantityInCart, onAdd, liked, onToggleLike }) {
  const { id, name, price, image } = product

  return (
    <article className="flex shrink-0 grow basis-40 snap-start flex-col border-r border-neutral-200 p-3 last:border-r-0 sm:basis-44">
      <div className="relative">
        <img src={img(image)} alt={name} loading="lazy" className="h-32 w-full object-contain" />
        <button
          type="button"
          aria-pressed={liked}
          aria-label={liked ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
          onClick={() => onToggleLike(id)}
          className="absolute right-0 top-0 cursor-pointer p-1 text-neutral-400 transition hover:scale-110 hover:text-brand"
        >
          <Heart size={20} className={liked ? 'fill-brand text-brand' : ''} />
        </button>
      </div>
      <p className="mt-3 font-bold">{formatPeso(price)}</p>
      <h3 className="mb-3 mt-1 break-words text-[0.78rem] font-semibold leading-tight">{name}</h3>
      <button
        type="button"
        onClick={() => onAdd(id)}
        className="mt-auto w-full cursor-pointer bg-brand px-3 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-pixel transition hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_#2a0a45] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
      >
        {quantityInCart > 0 ? `In cart ×${quantityInCart} · +1` : 'Add to cart'}
      </button>
    </article>
  )
}
