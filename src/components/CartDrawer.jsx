import { useEffect } from 'react'
import { Minus, PackageCheck, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatPeso, img } from '../utils/format.js'

// Slide-in cart. It owns no data: everything arrives as props and every button
// calls a function that App handed down.
export default function CartDrawer({ open, items, total, order, onClose, onChangeQty, onRemove, onCheckout, onDismissOrder }) {
  // Esc closes the drawer and the page behind it stops scrolling while it is open
  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const itemCount = items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        inert={!open}
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-panel shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-4 py-4">
          <h2 className="flex items-center gap-3 text-lg font-semibold">
            <ShoppingBag size={28} strokeWidth={1.5} />
            {itemCount} item(s)
          </h2>
          <button type="button" aria-label="Close cart" onClick={onClose} className="cursor-pointer p-1 hover:text-brand">
            <X size={26} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-4">
          {items.length > 0 && (
            <ul className="grid gap-px bg-neutral-200">
              {items.map((item) => (
                <li key={item.id} className="grid grid-cols-[3.5rem_1fr] gap-3 bg-white p-3">
                  <img src={img(item.image)} alt="" className="h-14 w-14 object-contain" />
                  <div>
                    <p className="text-sm font-semibold leading-tight">{item.name}</p>
                    <p className="mt-1 text-sm text-neutral-600">{formatPeso(item.price)}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="flex items-center border border-neutral-300">
                        <button type="button" aria-label={`Decrease quantity of ${item.name}`} onClick={() => onChangeQty(item.id, -1)} className="cursor-pointer p-1.5 hover:bg-brand-soft">
                          <Minus size={14} />
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold" aria-live="polite">{item.qty}</span>
                        <button type="button" aria-label={`Increase quantity of ${item.name}`} onClick={() => onChangeQty(item.id, 1)} className="cursor-pointer p-1.5 hover:bg-brand-soft">
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="font-bold text-brand-dark">{formatPeso(item.price * item.qty)}</p>
                      <button type="button" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.id)} className="cursor-pointer p-1.5 text-red-600 hover:bg-red-50">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {items.length === 0 && order && (
            <div className="mt-8 bg-white p-6 text-center">
              <PackageCheck size={48} strokeWidth={1.5} className="mx-auto text-green-600" />
              <h3 className="mt-3 font-pixel text-xl">ORDER CONFIRMED!</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Thank you! {order.count} item(s) · {formatPeso(order.total)}. This is a demo store, so no payment was taken.
              </p>
              <button type="button" onClick={onDismissOrder} className="mt-4 cursor-pointer bg-brand px-5 py-2 font-semibold text-white shadow-pixel">
                Continue shopping
              </button>
            </div>
          )}

          {items.length === 0 && !order && (
            <div className="mt-8 bg-white p-6 text-center">
              <ShoppingBag size={48} strokeWidth={1.25} className="mx-auto text-neutral-400" />
              <p className="mt-3 font-semibold">Your cart is empty</p>
              <p className="mt-1 text-sm text-neutral-600">Add something shiny and it shows up here.</p>
              <button type="button" onClick={onClose} className="mt-4 cursor-pointer bg-brand px-5 py-2 font-semibold text-white shadow-pixel">
                Start shopping
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-neutral-300 bg-white p-4">
          <p>
            Total: <strong className="text-xl text-brand-dark">{formatPeso(total)}</strong>
          </p>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onCheckout}
            className="cursor-pointer bg-brand px-6 py-2.5 font-semibold text-white shadow-pixel enabled:hover:bg-[#8a0fd6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Check out
          </button>
        </div>
      </aside>
    </div>
  )
}
