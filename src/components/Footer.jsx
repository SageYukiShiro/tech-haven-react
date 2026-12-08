import NewsletterForm from './NewsletterForm.jsx'
import { footerLinks, socials } from '../data/products.js'
import { img } from '../utils/format.js'

export default function Footer() {
  return (
    <footer className="mt-12 bg-brand text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-6 pt-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <img src={img('logo-footer.png')} alt="Tech Haven — the tech store for both newbies and enthusiasts" className="w-full max-w-[22rem]" />

        <div>
          <h2 className="text-lg font-semibold">Follow Tech Haven</h2>
          <ul className="mt-4 flex gap-3">
            {socials.map(({ id, label, name }) => (
              <li key={id}>
                <a
                  href="#top"
                  aria-label={name}
                  className="grid h-11 w-11 place-items-center border-2 border-white font-pixel text-sm font-bold shadow-[3px_3px_0_#2a0a45] transition hover:bg-white hover:text-brand"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold">Information &amp; Support</h2>
          <ul className="mt-4 grid gap-2">
            {footerLinks.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="underline underline-offset-4 hover:text-brand-soft">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-white/30 pt-6 md:col-span-3">
          <NewsletterForm />
        </div>
      </div>

      <p className="mx-auto max-w-7xl px-4 pb-6 text-right text-sm">© 2026 Tech Haven. All rights reserved.</p>
    </footer>
  )
}
