import { useState } from 'react'
import { formatPeso } from '../utils/format.js'

export default function Orders({ orders, onCancel }) {
  const [confirmId, setConfirmId] = useState(null)

  return (
    <section className="mx-auto my-10 max-w-2xl px-4">
      <h1 className="mb-4 text-2xl font-bold">📦 My Orders</h1>
      {!orders.length && <p>No orders yet. <a href="#top" className="text-brand underline">Start shopping</a></p>}
      {orders.map(({ id, items, total, address, payment, status }) => (
        <article key={id} className="mb-4 border border-neutral-300 p-4">
          <p className="flex justify-between font-bold"><span>Order #{id}</span><span className={status === 'Cancelled' ? 'text-red-600' : 'text-green-700'}>{status}</span></p>
          <p className="text-sm">{items.map((i) => `${i.name} × ${i.qty}`).join(', ')}</p>
          <p className="text-sm text-neutral-600">{payment}, deliver to {address}</p>
          <p className="my-2 text-right font-bold">{formatPeso(total)}</p>
          {status !== 'Cancelled' && (confirmId === id ? (
            <p className="flex flex-wrap justify-end gap-3 text-sm">Cancel this order? This can’t be undone.
              <button type="button" onClick={() => onCancel(id)} className="cursor-pointer font-bold text-red-600">Yes, cancel order</button>
              <button type="button" onClick={() => setConfirmId(null)} className="cursor-pointer font-bold text-brand">Go back</button>
            </p>
          ) : <button type="button" onClick={() => setConfirmId(id)} className="ml-auto block cursor-pointer bg-red-600 px-5 py-1 text-sm font-semibold text-white">Cancel order</button>)}
        </article>
      ))}
    </section>
  )
}
