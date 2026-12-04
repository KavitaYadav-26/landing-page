import { useEffect, useState } from 'react'
import { ArrowRight, Truck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { company } from '@/data/content'
import { images } from '@/data/images'
import { useInView } from '@/hooks/useInView'
import { Asterisk } from 'lucide-react'

/** Counts up from 0 when it scrolls into view. Shows the final number straight away for reduced-motion users. */
export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.4)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return }
    const start = performance.now()
    const dur = 1600
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])
  return <span ref={ref}>{n}{suffix}</span>
}

const counters = [
  { to: 25, suffix: ' t', title: 'Heaviest load we move', text: 'From a mini truck to a 25 tonne trailer, matched to your cargo.' },
  { to: 5, suffix: '', title: 'Vehicle classes', text: 'Mini trucks to multi-axle and flatbed trailers, one team plans it.' },
]

export function HomeAbout() {
  return (
    <Section id="about" labelledBy="home-about-title">
      <Reveal className="grid items-end gap-[clamp(1.5rem,5vw,5rem)] lg:grid-cols-2">
        <div>
         <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> About us
                        </p>
          <h2 id="home-about-title" className="mt-5 max-w-[16ch]">Moving your cargo, one shipment at a time</h2>
        </div>
        <div>
          <p className="max-w-[52ch] text-lg text-muted">
            Shankh Logistics moves freight by road for businesses across North, Central and West India. Whether it is a single consignment or regular bulk loads, we plan the vehicle, the route and the trip, and keep you informed until delivery.
          </p>
          <div className="mt-7">
            <Button variant="gold" size="lg" href="/about" icon={<ArrowRight size={18} />}>Know more</Button>
          </div>
        </div>
      </Reveal>

      <Reveal className="relative isolate mt-[clamp(2.5rem,5vw,4rem)] overflow-hidden rounded-3xl bg-night text-white">
        <img src={images.hero} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-night/95 via-night/85 to-night/70" aria-hidden="true" />
        <div className="grid gap-[clamp(2rem,5vw,4rem)] p-[clamp(1.75rem,4vw,3.5rem)] lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <h3 className="max-w-[14ch] font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] font-bold tracking-tight text-white">
            Driven by the road. Powered by <span className="text-brand-300">people.</span>
          </h3>
          <ul className="grid gap-8 sm:grid-cols-2">
            {counters.map((c) => (
              <li key={c.title} className="border-l border-white/20 pl-6">
                <p className="font-display text-[clamp(3rem,6vw,4.75rem)] leading-none font-bold tracking-tight text-white"><Counter to={c.to} suffix={c.suffix} /></p>
                <p className="mt-3 font-display text-lg font-semibold text-brand-300">{c.title}</p>
                <p className="mt-1.5 text-[0.95rem] leading-snug text-white/70">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}

const taglines = [company.tagline, 'GPS-tracked on every trip', 'Verified drivers', 'Clear pricing, no hidden charges', 'North, Central and West India']

/** Slow tagline marquee. Decorative, so hidden from screen readers. */
export function TaglineMarquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden bg-night py-5 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className="flex w-max gap-12 whitespace-nowrap font-display text-[clamp(1.15rem,2.2vw,1.6rem)] font-semibold text-white/85 motion-safe:animate-[marquee_45s_linear_infinite]">
        {[0, 1].flatMap((n) => taglines.map((t) => (
          <span key={`${n}${t}`} className="inline-flex items-center gap-12">{t}<Truck size={18} className="text-brand-300" /></span>
        )))}
      </div>
    </div>
  )
}