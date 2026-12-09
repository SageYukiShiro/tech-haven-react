import { useState } from 'react'
import { MessageCircle, Search, Undo2 } from 'lucide-react'

// Each admin is one conversation in the left list.
const admins = [
  { id: 'support', name: 'Customer Support', note: 'Product questions and tech help' },
  { id: 'orders', name: 'Orders & Shipping', note: 'Tracking, cancellations, returns' },
  { id: 'feedback', name: 'Feedback Team', note: 'Suggestions and complaints' },
]

export default function Chat({ messages, onSend }) {
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(null)
  const [draft, setDraft] = useState('')

  const active = admins.find((a) => a.id === activeId)
  const thread = messages[activeId] ?? []
  const visible = admins.filter((a) => a.name.toLowerCase().includes(query.trim().toLowerCase()))

  const send = (e) => {
    e.preventDefault()
    if (!draft.trim()) return
    onSend(activeId, draft.trim())
    setDraft('')
  }

  return (
    <div className="mx-auto grid min-h-[65vh] max-w-7xl md:grid-cols-[18rem_1fr]">
      <aside className="bg-panel p-3">
        <label className="flex items-center gap-2 bg-white p-2">
          <Search size={20} />
          <span className="sr-only">Search chat</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search chat" className="w-full text-sm outline-none" />
        </label>
        <ul className="mt-3 grid gap-1">
          {visible.map(({ id, name, note }) => (
            <li key={id}>
              <button type="button" onClick={() => setActiveId(id)} className={`w-full cursor-pointer p-2 text-left ${id === activeId ? 'bg-white font-bold' : 'hover:bg-white/60'}`}>
                {name}
                <span className="block text-xs font-normal text-neutral-600">{messages[id]?.at(-1)?.text ?? note}</span>
              </button>
            </li>
          ))}
          {visible.length === 0 && <li className="p-2 text-sm">No chats found.</li>}
        </ul>
      </aside>

      <section className="relative flex flex-col p-4">
        <a href="#top" aria-label="Back to shop" className="absolute right-3 top-3"><Undo2 size={20} /></a>
        {!active ? (
          <div className="m-auto grid justify-items-center gap-3 text-center">
            <MessageCircle size={160} strokeWidth={0.8} />
            <p className="text-2xl">{admins.length ? 'Pick an admin to message' : ''}</p>
          </div>
        ) : (
          <>
            <h1 className="mb-3 border-b pb-2 text-lg font-bold">{active.name}</h1>
            <div className="mb-3 grid flex-1 content-start gap-2 overflow-y-auto">
              {thread.length === 0 && (
                <div className="m-auto grid justify-items-center gap-2 pt-10">
                  <MessageCircle size={120} strokeWidth={0.8} />
                  <p className="text-xl">No message available</p>
                </div>
              )}
              {thread.map(({ id, from, text }) => (
                <p key={id} className={`max-w-[80%] px-3 py-2 text-sm ${from === 'me' ? 'ml-auto bg-brand text-white' : 'bg-panel'}`}>{text}</p>
              ))}
            </div>
            <form onSubmit={send} className="flex gap-2">
              <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Send Message here" aria-label="Message" className="flex-1 border border-neutral-400 p-2" />
              <button className="cursor-pointer bg-brand px-5 font-bold text-white">Send</button>
            </form>
          </>
        )}
      </section>
    </div>
  )
}
