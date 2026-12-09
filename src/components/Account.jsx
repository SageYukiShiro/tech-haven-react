import { useState } from 'react'
import { formatPeso } from '../utils/format.js'

const links = [
  ['profile', 'Profile'], ['payment', 'Payment Methods'], ['addresses', 'Addresses'],
  ['password', 'Change Password'], ['privacy', 'Notification and privacy setting'],
]
const prefLabels = ['Email Notification', 'Order Updates', 'Promotions', 'Customer Surveys', 'SMS Notification']
const input = 'w-full border border-neutral-400 bg-white p-2'
const saveBtn = 'cursor-pointer bg-brand px-8 py-1.5 font-bold text-white'

function Field({ label, children }) {
  return <label className="grid gap-1 text-sm font-semibold">{label}{children}</label>
}

function Profile({ user, onUpdate }) {
  const [form, setForm] = useState({ username: '', phone: '', gender: '', birthdate: '', ...user.profile, name: user.name })
  const [saved, setSaved] = useState(false)
  const set = (key) => (e) => { setForm({ ...form, [key]: e.target.value }); setSaved(false) }
  const save = (e) => {
    e.preventDefault()
    const { name, ...profile } = form
    onUpdate({ name: name.trim() || user.name, profile })
    setSaved(true)
  }
  return (
    <form onSubmit={save} className="grid max-w-md gap-3">
      <h2 className="text-xl font-bold">My Profile</h2>
      <Field label="Username"><input value={form.username} onChange={set('username')} className={input} /></Field>
      <Field label="Name"><input value={form.name} onChange={set('name')} className={input} /></Field>
      <Field label="Email"><input value={user.email} readOnly className={`${input} bg-panel`} /></Field>
      <Field label="Phone number"><input type="tel" value={form.phone} onChange={set('phone')} className={input} /></Field>
      <fieldset className="flex gap-4 text-sm"><legend className="font-semibold">Gender</legend>
        {['Male', 'Female', 'Other'].map((g) => (
          <label key={g} className="flex gap-1"><input type="radio" name="gender" value={g} checked={form.gender === g} onChange={set('gender')} />{g}</label>
        ))}
      </fieldset>
      <Field label="Date of birth"><input type="date" value={form.birthdate} onChange={set('birthdate')} className={input} /></Field>
      <button className={saveBtn}>Save</button>
      {saved && <p role="status" className="text-sm text-green-700">Profile saved.</p>}
    </form>
  )
}

function Payment({ user, onUpdate }) {
  const [form, setForm] = useState({ number: '', expiry: '', cvc: '', holder: '' })
  const [error, setError] = useState('')
  const cards = user.cards ?? []
  const add = (e) => {
    e.preventDefault()
    const digits = form.number.replace(/\s/g, '')
    if (!/^\d{16}$/.test(digits)) return setError('Card number must be 16 digits.')
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) return setError('Expiry must look like MM/YY.')
    if (!/^\d{3,4}$/.test(form.cvc)) return setError('CVC must be 3 or 4 digits.')
    if (!form.holder.trim()) return setError('Enter the name on the card.')
    // Only the last 4 digits and name are kept; the full number and CVC are never stored.
    onUpdate({ cards: [...cards, { id: Date.now(), last4: digits.slice(-4), expiry: form.expiry, holder: form.holder.trim() }] })
    setForm({ number: '', expiry: '', cvc: '', holder: '' }); setError('')
  }
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  return (
    <div className="grid max-w-md gap-4">
      <h2 className="text-xl font-bold">Payment Methods</h2>
      {cards.length === 0 && <p className="text-sm">No saved cards yet.</p>}
      {cards.map(({ id, last4, expiry, holder }) => (
        <p key={id} className="flex justify-between border p-3 text-sm"><span>Card ending {last4}, exp {expiry}, {holder}</span>
          <button type="button" onClick={() => onUpdate({ cards: cards.filter((c) => c.id !== id) })} className="cursor-pointer text-red-600">Remove</button></p>
      ))}
      <form onSubmit={add} className="grid gap-3">
        <Field label="Card Number"><input inputMode="numeric" value={form.number} onChange={set('number')} className={input} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Expiry Date"><input placeholder="MM/YY" value={form.expiry} onChange={set('expiry')} className={input} /></Field>
          <Field label="CVC"><input inputMode="numeric" value={form.cvc} onChange={set('cvc')} className={input} /></Field>
        </div>
        <Field label="Name on card"><input value={form.holder} onChange={set('holder')} className={input} /></Field>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button className={saveBtn}>Save</button>
      </form>
    </div>
  )
}

function Addresses({ user, onUpdate }) {
  const [form, setForm] = useState({ fullName: '', phone: '', address: '' })
  const [error, setError] = useState('')
  const list = user.addresses ?? []
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const add = (e) => {
    e.preventDefault()
    if (!form.fullName.trim() || form.address.trim().length < 10) return setError('Enter a name and a full street address.')
    onUpdate({ addresses: [...list, { id: Date.now(), ...form }] })
    setForm({ fullName: '', phone: '', address: '' }); setError('')
  }
  return (
    <div className="grid max-w-md gap-4">
      <h2 className="text-xl font-bold">My Address</h2>
      {list.map(({ id, fullName, phone, address }) => (
        <p key={id} className="flex justify-between gap-3 border p-3 text-sm"><span>{fullName} {phone && `| ${phone}`}<br />{address}</span>
          <button type="button" onClick={() => onUpdate({ addresses: list.filter((a) => a.id !== id) })} className="cursor-pointer self-start text-red-600">Remove</button></p>
      ))}
      <form onSubmit={add} className="grid gap-3">
        <Field label="Full Name"><input value={form.fullName} onChange={set('fullName')} className={input} /></Field>
        <Field label="Contact Number"><input type="tel" value={form.phone} onChange={set('phone')} className={input} /></Field>
        <Field label="Street Address"><textarea value={form.address} onChange={set('address')} className={input} /></Field>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button className={saveBtn}>Add new address</button>
      </form>
    </div>
  )
}

function Password({ user, onUpdate }) {
  const [form, setForm] = useState({ current: '', next: '', confirm: '' })
  const [msg, setMsg] = useState({ ok: false, text: '' })
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const fail = (text) => setMsg({ ok: false, text })
    if (form.current !== user.password) return fail('Current password is incorrect.')
    if (form.next.length < 8) return fail('New password needs at least 8 characters.')
    if (form.next !== form.confirm) return fail('Passwords do not match.')
    onUpdate({ password: form.next })
    setForm({ current: '', next: '', confirm: '' }); setMsg({ ok: true, text: 'Password changed.' })
  }
  return (
    <form onSubmit={submit} className="grid max-w-md gap-3">
      <h2 className="text-xl font-bold">Change Password</h2>
      <Field label="Current Password"><input type="password" value={form.current} onChange={set('current')} className={input} /></Field>
      <Field label="New Password"><input type="password" value={form.next} onChange={set('next')} className={input} /></Field>
      <Field label="Confirm Password"><input type="password" value={form.confirm} onChange={set('confirm')} className={input} /></Field>
      {msg.text && <p role="alert" className={`text-sm ${msg.ok ? 'text-green-700' : 'text-red-600'}`}>{msg.text}</p>}
      <button className={saveBtn}>Save</button>
    </form>
  )
}

function Privacy({ user, onUpdate, onDelete }) {
  const [confirming, setConfirming] = useState(false)
  const prefs = user.prefs ?? {}
  return (
    <div className="grid max-w-md gap-3">
      <h2 className="text-xl font-bold">Notification and Privacy Setting</h2>
      {prefLabels.map((label) => (
        <label key={label} className="flex items-center justify-between border-b py-2">{label}
          <input type="checkbox" checked={!!prefs[label]} onChange={(e) => onUpdate({ prefs: { ...prefs, [label]: e.target.checked } })} /></label>
      ))}
      {confirming ? (
        <p className="flex flex-wrap items-center gap-3 text-sm">Delete your account for good?
          <button type="button" onClick={onDelete} className="cursor-pointer font-bold text-red-600">Yes, delete</button>
          <button type="button" onClick={() => setConfirming(false)} className="cursor-pointer font-bold text-brand">Keep it</button></p>
      ) : <button type="button" onClick={() => setConfirming(true)} className="w-fit cursor-pointer bg-red-600 px-4 py-1.5 font-bold text-white">Request Account Deletion</button>}
    </div>
  )
}

function History({ orders }) {
  return (
    <div className="grid max-w-xl gap-3">
      <h2 className="text-xl font-bold">Purchase History</h2>
      {orders.length === 0 && <p className="text-sm">No purchases yet.</p>}
      {orders.map(({ id, items, total, status }) => (
        <article key={id} className="border p-3 text-sm">
          <p className="flex justify-between font-bold"><span>Order #{id}</span><span>{status}</span></p>
          {items.map((i) => <p key={i.id}>{i.name} × {i.qty}</p>)}
          <p className="text-right font-bold">Total Price: {formatPeso(total)}</p>
        </article>
      ))}
      <a href="#orders" className="text-sm text-brand underline">Manage orders</a>
    </div>
  )
}

function Notifications({ orders }) {
  // Notifications are made from the orders, so there is nothing extra to store.
  return (
    <div className="grid max-w-xl gap-3">
      <h2 className="text-xl font-bold">Notification</h2>
      {orders.length === 0 && <p className="text-sm">You have no notifications.</p>}
      {orders.map(({ id, status }) => (
        <p key={id} className="border p-3 text-sm">{status === 'Cancelled' ? `You cancelled order #${id}.` : `Order #${id} was placed and is ${status.toLowerCase()}.`}</p>
      ))}
    </div>
  )
}

export default function Account({ section, user, orders, onUpdate, onLogout, onDelete }) {
  const nav = (id, label) => (
    <a key={id} href={`#account-${id}`} className={`block py-0.5 text-sm ${section === id ? 'font-bold text-brand underline' : ''}`}>{label}</a>
  )
  const views = {
    profile: <Profile user={user} onUpdate={onUpdate} />,
    payment: <Payment user={user} onUpdate={onUpdate} />,
    addresses: <Addresses user={user} onUpdate={onUpdate} />,
    password: <Password user={user} onUpdate={onUpdate} />,
    privacy: <Privacy user={user} onUpdate={onUpdate} onDelete={onDelete} />,
    history: <History orders={orders} />,
    notifications: <Notifications orders={orders} />,
  }
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[15rem_1fr]">
      <aside className="grid content-start gap-2 bg-panel p-4">
        <p className="font-bold">User Profile</p>
        <p className="text-sm text-neutral-600">{user.name}</p>
        <p className="mt-2 font-bold">Account Setting</p>
        {links.map(([id, label]) => nav(id, label))}
        <div className="mt-2 font-bold">{nav('history', 'Purchase History')}{nav('notifications', 'Notifications')}</div>
        <button type="button" onClick={onLogout} className="w-fit cursor-pointer font-bold">Log out</button>
      </aside>
      <section>{views[section] ?? views.profile}</section>
    </div>
  )
}
