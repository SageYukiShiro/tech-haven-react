import { formatPeso, img } from '../utils/format.js'

// Props are destructured in the parameter list. The parent hands down one product,
// how many are already in the cart, and a function to call when the button is clicked.
export default function ProductCard({ product, quantityInCart, onAdd }) {
  const { id, name, price, image } = product

  return (
    <article className="flex shrink-0 grow basis-40 snap-start flex-col border-r border-neutral-200 p-3 last:border-r-0 sm:basis-44">
      <img src={img(image)} alt={name} loading="lazy" className="h-32 w-full object-contain" />
      <p className="mt-3 font-bold">{formatPeso(price)}</p>
      <h3 className="mb-3 mt-1 text-[0.78rem] font-semibold leading-tight">{name}</h3>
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
