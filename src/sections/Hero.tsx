import { ArrowRight, BadgeCheck, LocateFixed, PhoneCall } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { heroSlides, heroVideo } from '@/data/images'

const assurances = [
  { icon: LocateFixed, text: 'GPS-tracked vehicles' },
  { icon: BadgeCheck, text: 'Verified drivers' },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[min(95svh,56rem)] flex-col justify-end overflow-hidden bg-night pt-[calc(var(--spacing-header)+4rem)] text-white nav:pt-[calc(var(--spacing-header)+var(--spacing-topbar)+4rem)]">
      {heroVideo ? (
        <video src={heroVideo} poster={heroSlides[0].src} autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 -z-20 size-full object-cover" />
      ) : (
        <img
          src={heroSlides[0].src}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute bottom-0 left-0 -z-20 size-full object-cover object-[62%_bottom] lg:h-auto lg:w-[100%] lg:max-w-none"
        />
      )}

      <Container className="pb-[clamp(3rem,8vw,7rem)]">
        {/* <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-300 backdrop-blur motion-safe:animate-rise">
          <MapPin size={15} aria-hidden="true" /> Road freight from Lucknow, Uttar Pradesh
        </p> */}
        <h3 id="hero-title" className="mt-6 max-w-none !text-[clamp(1.6rem,3.2vw,3rem)] text-white motion-safe:animate-rise [animation-delay:120ms]">
  <span className="block [text-shadow:0_2px_18px_rgb(0_0_0/0.5)]">Connecting Businesses,</span>
  <span className="block bg-linear-to-r from-brand-300 to-brand bg-clip-text leading-[1.1] text-transparent drop-shadow-[0_2px_10px_rgb(0_0_0/0.45)]">Delivering Possibilities.</span>
</h3>
        <p className="mt-6 max-w-[30rem] text-[1.1rem] text-white [text-shadow:0_1px_14px_rgb(0_0_0/0.6)] motion-safe:animate-rise [animation-delay:240ms] lg:max-w-[32rem]">
          At Shankh Logistics, we make every move count with smart solutions, smooth operations, and a commitment to excellence. Together, we connect opportunities and drive growth.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5 motion-safe:animate-rise [animation-delay:360ms]">
          <Button variant="gold" href="/book" size="lg" icon={<ArrowRight size={18} />}>Book Your Requirements</Button>

          <Button href="/contact" size="lg" variant="onDark" ><span className="inline-flex items-center gap-2 whitespace-nowrap">
            <PhoneCall size={18} />
            Contact Us
          </span></Button>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-9 gap-y-3 text-[0.95rem] text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.6)] motion-safe:animate-rise [animation-delay:440ms]">
          {assurances.map(({ icon: Icon, text }) => (
            <li key={text} className="inline-flex items-center gap-2.5"><Icon size={18} className="text-brand-300" aria-hidden="true" />{text}</li>
          ))}
        </ul>
      </Container>
    </section>
  )
}