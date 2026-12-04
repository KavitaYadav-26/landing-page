import { ArrowRight, BadgeCheck, LocateFixed, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { heroSlides, heroVideo } from '@/data/images'

const assurances = [
  { icon: LocateFixed, text: 'GPS-tracked vehicles' },
  { icon: BadgeCheck, text: 'Verified drivers' },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[min(82svh,44rem)] flex-col justify-end overflow-hidden bg-night pt-[calc(var(--spacing-header)+4rem)] text-white nav:pt-[calc(var(--spacing-header)+var(--spacing-topbar)+4rem)]">
      {heroVideo ? (
        <video src={heroVideo} poster={heroSlides[0].src} autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 -z-20 size-full object-cover" />
      ) : (
        <img src={heroSlides[0].src} alt="" aria-hidden="true" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-center" />
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#07302a]/95 via-night/70 to-night/20" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-night/80 to-transparent" aria-hidden="true" />

      <Container className="pb-[clamp(2.5rem,6vw,4.5rem)]">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-300 backdrop-blur motion-safe:animate-rise">
          <MapPin size={15} aria-hidden="true" /> Road freight from Lucknow, Uttar Pradesh
        </p>
        <h1 id="hero-title" className="mt-6 max-w-[14ch] !text-[clamp(2.6rem,5.5vw,4.75rem)] text-white motion-safe:animate-rise [animation-delay:120ms]">
          Your road freight partner, <span className="bg-linear-to-r from-brand-300 to-brand bg-clip-text text-transparent">on time.</span>
        </h1>
        <p className="mt-6 max-w-[36rem] text-[1.1rem] text-white/80 motion-safe:animate-rise [animation-delay:240ms]">
          Full truck load, part load and heavy cargo across North, Central and West India, with a confirmed rate from our team, not an auto-generated estimate.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5 motion-safe:animate-rise [animation-delay:360ms]">
          <Button variant="gold" href="/book" size="lg" icon={<ArrowRight size={18} />}>Book a Shipment</Button>
          <Button href="/services" size="lg" variant="onDark">Our Services</Button>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-9 gap-y-3 text-[0.95rem] text-white/80 motion-safe:animate-rise [animation-delay:440ms]">
          {assurances.map(({ icon: Icon, text }) => (
            <li key={text} className="inline-flex items-center gap-2.5"><Icon size={18} className="text-brand-300" aria-hidden="true" />{text}</li>
          ))}
        </ul>
      </Container>
    </section>
  )
}