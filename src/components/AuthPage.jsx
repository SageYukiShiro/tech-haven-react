import { useState } from 'react'
import { img } from '../utils/format.js'

// [key, label, type, placeholder, half width?]
const fields = {
  login: [['email', 'Email', 'email', 'Example@email.com'], ['password', 'Password', 'password', '***********']],
  signup: [['first', 'First name', 'text', 'Johnson', true], ['last', 'Last name', 'text', 'Son', true], ['email', 'Email', 'email', 'Example@email.com', true], ['phone', 'Phone number', 'tel', '09000000000', true], ['password', 'Password', 'password', '***********'], ['confirm', 'ReType Password', 'password', '***********'], ['birthdate', 'Birthdate', 'date', '']],
}
const btn = 'mx-auto cursor-pointer rounded-md bg-brand px-10 py-2 font-bold text-white'

export default function AuthPage({ mode, users, onSignup, onLogin }) {
  const [form, setForm] = useState({ first: '', last: '', phone: '', email: '', password: '', confirm: '', birthdate: '' })
  const [error, setError] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [show, setShow] = useState(false)
  const isSignup = mode === 'signup'

  const submit = (e) => {
    e.preventDefault()
    const email = form.email.trim().toLowerCase()
    const user = users.find((u) => u.email === email)
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.')
    if (form.password.length < 8) return setError('Password needs at least 8 characters.')
    if (!isSignup) {
      return user?.password === form.password ? onLogin(user) : setError('Email or password is incorrect.')
    }
    if (!form.first.trim() || !form.last.trim()) return setError('Enter your first and last name.')
    const adult = new Date(form.birthdate)
    adult.setFullYear(adult.getFullYear() + 18)
    if (!(adult <= new Date())) return setError('You must be 18 or older.')
    if (!agreed) return setError('Tick the box to accept the Privacy Policy.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    if (user) return setError('That email already has an account. Log in instead.')
    onSignup({ name: `${form.first.trim()} ${form.last.trim()}`, email, password: form.password })
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 p-4">
      <form noValidate onSubmit={submit} aria-label={isSignup ? 'Sign up' : 'Log in'} className="relative mx-auto grid max-w-md grid-cols-2 gap-3 bg-white p-5">
        <a href="#top" aria-label="Close" className="absolute right-3 top-2 text-2xl">×</a>
        <img src={img('logo.png')} alt="Tech Haven" className="col-span-2 mx-auto h-24" />
        {fields[mode].map(([key, label, type, placeholder, half]) => (
          <label key={key} className={`grid gap-1 text-sm ${half ? '' : 'col-span-2'}`}>
            {label}
            <input type={type === 'password' && show ? 'text' : type} placeholder={placeholder} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="w-full min-w-0 rounded-md bg-panel p-2" />
          </label>
        ))}
        <div className="col-span-2 grid gap-3 text-center text-sm">
          <div className="flex justify-between text-brand">
            <button type="button" onClick={() => setShow(!show)} className="cursor-pointer">{show ? 'Hide' : 'Show'} password</button>
            {!isSignup && <button type="button" onClick={() => setError('Password reset is not available in this demo.')} className="cursor-pointer">Forgot Password?</button>}
          </div>
          {isSignup && (
            <label className="flex gap-2 text-left text-xs">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
              By creating an account with Tech Haven, you confirm that you’re 18 or older, agree to our Privacy Policy, and that your details are accurate.
            </label>
          )}
          {error && <p role="alert" className="text-red-600">{error}</p>}
          <button className={btn}>{isSignup ? 'Sign up' : 'Login'}</button>
          <p className="flex items-center gap-3 before:h-px before:flex-1 before:bg-ink after:h-px after:flex-1 after:bg-ink">OR</p>
          {['Google', 'Facebook'].map((name) => (
            <button key={name} type="button" onClick={() => setError(`${name} sign-in is not available in this demo.`)} className={btn}>Continue with {name}</button>
          ))}
          <p>{isSignup ? 'Have an account?' : "Don't have an account yet?"}<br /><a href={isSignup ? '#login' : '#signup'} className="text-brand">{isSignup ? 'Login' : 'Sign Up'}</a></p>
          {!isSignup && <p className="text-xs text-neutral-500">Demo account: demo@techhaven.com / password123</p>}
        </div>
      </form>
    </div>
  )
}
