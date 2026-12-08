import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { slides } from '../data/slides.js'
import { img } from '../utils/format.js'

const setupButton =
  'inline-block cursor-pointer rounded-xl border-2 border-ink bg-white px-5 py-2 font-pixel text-sm font-bold text-ink shadow-[4px_4px_0_#1b1b1f] transition hover:bg-brand-soft'

// One slide. The `kind` field in the data picks the layout.
function Slide({ slide, onShop }) {
  const { kind, cta } = slide
  const button = cta && (
    <button type="button" onClick={() => onShop(cta.category)} className={setupButton}>
      {cta.label}
    </button>
  )

  if (kind === 'banner') {
    return (
      <div className="bg-[#0b0b0d]">
        <img src={img(slide.image)} alt={slide.alt} className="h-52 w-full object-cover object-left md:h-[19rem] md:object-contain md:object-center" />
      </div>
    )
  }

  if (kind === 'brand') {
    return (
      <div className="grid h-full bg-brand md:grid-cols-[7fr_5fr]">
        <div className="flex flex-col items-start justify-center gap-4 px-6 py-6 md:pl-14">
          <img src={img('logo-footer.png')} alt="Tech Haven — the tech store for both newbies and enthusiasts" className="w-full max-w-[26rem]" />
          {button}
        </div>
        <img src={img('hero-gamer.png')} alt="Gamer with headphones at a multi-monitor setup" className="hidden h-full w-full object-cover object-left md:block" />
      </div>
    )
  }

  if (kind === 'text') {
    return (
      <div className="grid h-full bg-brand text-white md:grid-cols-[7fr_5fr]">
        <div className="flex flex-col items-start justify-center gap-4 px-6 py-8 md:pl-14">
          <h2 className="font-pixel text-2xl font-bold leading-snug [text-shadow:0_0_12px_rgba(255,255,255,.55)] md:text-3xl">{slide.title}</h2>
          <p className="font-pixel text-xs leading-relaxed md:text-sm">{slide.body}</p>
          {button}
        </div>
        <img src={img('hero-gamer.png')} alt="" aria-hidden="true" className="hidden h-full w-full object-cover object-left md:block" />
      </div>
    )
  }

  // kind === 'promo'
  return (
    <div className="grid h-full items-center bg-neutral-900 text-white md:grid-cols-2">
      <div className="order-2 flex flex-col items-start gap-3 px-6 py-6 md:order-1 md:pl-14">
        <span className="rounded bg-amber-400 px-2 py-0.5 text-xs font-bold text-ink">{slide.badge}</span>
        <h2 className="text-2xl font-bold leading-tight md:text-3xl">{slide.title}</h2>
        <p className="text-sm text-white/60">{slide.specs}</p>
        <button type="button" onClick={() => onShop(cta.category)} className="cursor-pointer rounded bg-brand px-5 py-2 font-semibold hover:bg-[#8a0fd6]">
          {cta.label}
        </button>
      </div>
      <div className="order-1 flex justify-center p-4 md:order-2">
        <img src={img(slide.image)} alt="HP Victus 15 gaming laptop bundle" className="max-h-64 object-contain" />
      </div>
    </div>
  )
}

export default function Hero({ onShop }) {
  const [current, setCurrent] = useState(0) // index of the visible slide
  const [paused, setPaused] = useState(false)

  const go = (index) => setCurrent((index + slides.length) % slides.length)

  // auto-advance every 6s; restarts whenever the slide changes and stops on hover
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % slides.length), 6000)
    return () => clearTimeout(timer)
  }, [current, paused])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative mx-auto mt-4 max-w-7xl overflow-hidden px-0 sm:px-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden">
        <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${current * 100}%)` }}>
          {slides.map((slide, index) => (
            <div key={slide.id} className="min-h-52 w-full shrink-0 md:h-[19rem]" aria-hidden={index !== current} role="group" aria-label={`Slide ${index + 1} of ${slides.length}`}>
              <Slide slide={slide} onShop={onShop} />
            </div>
          ))}
        </div>

        <button type="button" aria-label="Previous slide" onClick={() => go(current - 1)} className="absolute left-1 top-1/2 hidden -translate-y-1/2 cursor-pointer rounded-full bg-black/35 p-1.5 text-white hover:bg-black/60 md:block">
          <ChevronLeft />
        </button>
        <button type="button" aria-label="Next slide" onClick={() => go(current + 1)} className="absolute right-1 top-1/2 hidden -translate-y-1/2 cursor-pointer rounded-full bg-black/35 p-1.5 text-white hover:bg-black/60 md:block">
          <ChevronRight />
        </button>

        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === current}
              onClick={() => go(index)}
              className={`h-1 w-8 cursor-pointer rounded-full transition ${index === current ? 'bg-white' : 'bg-white/45 hover:bg-white/75'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
