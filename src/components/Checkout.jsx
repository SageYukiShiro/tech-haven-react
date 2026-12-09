import { useState } from 'react'
import { formatPeso } from '../utils/format.js'

export default function Checkout({ items, total, onPlaceOrder }) {
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState('Cash on Delivery')
  const [error, setError] = useState('')

  if (!items.length) return <p className="my-16 text-center">Your cart is empty. <a href="#top" className="text-brand underline">Keep shopping</a></p>

  const submit = (e) => {
    e.preventDefault()
    if (address.trim().length < 10) return setError('Enter your full delivery address.')
    onPlaceOrder({ address: address.trim(), payment })
  }

  return (
    <form onSubmit={submit} className="mx-auto my-10 grid max-w-2xl gap-4 px-4">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <ul>{items.map(({ id, name, qty, price }) => <li key={id} className="flex justify-between gap-4 border-b py-2"><span>{name} × {qty}</span><span>{formatPeso(price * qty)}</span></li>)}</ul>
      <p className="text-right text-lg font-bold">Total: {formatPeso(total)}</p>
      <label className="grid gap-1 font-semibold">Delivery address
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="border border-neutral-400 p-2 font-normal" />
      </label>
      <label className="grid gap-1 font-semibold">Payment method
        <select value={payment} onChange={(e) => setPayment(e.target.value)} className="border border-neutral-400 p-2 font-normal">
          {['Cash on Delivery', 'Credit/Debit Card', 'Online Banking', 'E-Wallet'].map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button className="cursor-pointer bg-brand py-2 font-bold text-white shadow-pixel">Place order</button>
    </form>
  )
}
