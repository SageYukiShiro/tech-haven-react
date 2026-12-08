import { useId, useState } from 'react'
import { Mail } from 'lucide-react'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// A controlled form: the input's value lives in state, and every keystroke goes
// through onChange. Validation runs on submit and again while the user fixes it.
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribed, setSubscribed] = useState('') // holds the address once signed up
  const inputId = useId()
  const errorId = useId()

  const validate = (value) => {
    if (!value.trim()) return 'Enter your email address.'
    if (!emailPattern.test(value.trim())) return 'That email address doesn’t look right.'
    return ''
  }

  const handleChange = (event) => {
    setEmail(event.target.value)
    if (error) setError(validate(event.target.value)) // clear the message as soon as it is fixed
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const message = validate(email)
    setError(message)
    if (message) return
    setSubscribed(email.trim())
    setEmail('')
  }

  if (subscribed) {
    return (
      <div role="status" className="border-2 border-white p-4 shadow-[3px_3px_0_#2a0a45]">
        <p className="font-pixel text-lg">YOU’RE IN!</p>
        <p className="mt-1 text-sm">Deals and new-drop alerts will land at {subscribed}.</p>
        <button type="button" onClick={() => setSubscribed('')} className="mt-3 cursor-pointer text-sm underline underline-offset-4 hover:text-brand-soft">
          Use a different email
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className="flex items-center gap-2 text-lg font-semibold">
        <Mail size={20} /> Get tech deals in your inbox
      </label>
      <div className="mt-3 flex max-w-md">
        <input
          id={inputId}
          type="email"
          value={email}
          onChange={handleChange}
          placeholder="you@example.com"
          autoComplete="email"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 bg-white px-3 py-2.5 text-ink outline-none placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-brand-soft"
        />
        <button type="submit" className="cursor-pointer bg-ink px-4 font-semibold text-white shadow-[3px_3px_0_#2a0a45] hover:bg-black">
          Sign up
        </button>
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-2 inline-block bg-white px-2 py-1 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
    </form>
  )
}
