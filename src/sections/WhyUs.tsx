<<<<<<< HEAD
import { ArrowRight, Asterisk, LocateFixed } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { advantages } from '@/data/home'

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="py-section">
      <Container>
        {/* Heading */}
        <Reveal>
          <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Why Choose us
          </p>
          <h2 id="why-title">Why businesses choose Shankh</h2>
          <p className="mt-5 max-w-[64ch] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-relaxed text-charcoal">
            Every shipment carries your reputation with it. We keep our promise to you, and yours to your customers, through careful planning, verified drivers, GPS-tracked vehicles and regular updates until delivery.
          </p>
        </Reveal>

        {/* Advantage cards */}
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 80}>
              <div className="group relative flex h-full min-h-[17rem] flex-col overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-colors duration-300 hover:border-brand hover:bg-brand-50">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brand-300 to-brand" />
                <span aria-hidden="true" className="pointer-events-none absolute top-5 right-6 font-display text-6xl leading-none font-extrabold text-transparent [-webkit-text-stroke:1.5px_var(--color-line)]">0{i + 1}</span>
                <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-b from-brand-300 to-brand text-brand-900 transition-colors duration-300 group-hover:bg-night group-hover:from-night group-hover:to-night group-hover:text-brand">
                  <a.icon size={26} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="mt-7 text-[1.3rem]">{a.title}</h3>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-muted group-hover:text-charcoal">{a.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Highlight strip */}
       <Reveal className="mt-10">
  <section
    aria-label="Shipment tracking"
    className="relative isolate flex flex-col gap-8 overflow-hidden rounded-[1.75rem] bg-night px-6 py-5 text-white shadow-2xl shadow-night/20 ring-1 ring-white/10 sm:px-10 sm:py-10 md:flex-row md:items-center md:justify-between"
  >
    <span
      aria-hidden="true"
      className="absolute -top-12 -right-8 size-40 rounded-full bg-brand/25 blur-3xl"
    />
    <span
      aria-hidden="true"
      className="absolute -bottom-12 -left-6 size-32 rounded-full bg-white/5 blur-3xl"
    />

    <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
      <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand text-[#0e1516] shadow-lg shadow-brand/25 ring-1 ring-white/20">
        <LocateFixed size={26} aria-hidden="true" />
      </span>
      <div>
        <p className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
          Live GPS Tracking on Every Trip
        </p>
        <p className="mt-1.5 max-w-xl text-[0.95rem] leading-relaxed text-white/70">
          Complete visibility from pickup to delivery — with regular trip
          updates on call or WhatsApp.
        </p>
      </div>
    </div>

    <div className="relative flex flex-wrap justify-center gap-3 md:justify-end">
      <Button variant="gold" href="/book" icon={<ArrowRight size={18} />}>
        Book a Shipment
      </Button>
      <Button variant="onDark" href="/contact">
        Talk to Our Team
      </Button>
    </div>
  </section>
</Reveal>
      </Container>
    </section>
  )
}
=======
import { Reveal } from '@/components/ui/Reveal'
import { IconBadge } from '@/components/ui/IconBadge'
import { Section } from '@/components/ui/Section'
import { advantages } from '@/data/home'
import { images } from '@/data/images'

export function WhyUs() {
  return (
    <Section id="why" labelledBy="why-title">
      <div className="grid items-center gap-[clamp(2rem,6vw,6rem)] lg:grid-cols-2">
        <Reveal variant="left">
          <img
            src={images.warehouse}
            alt="Workers handling boxes on warehouse shelves"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lg max-lg:aspect-[4/3]"
          />
        </Reveal>

        <Reveal variant="right">
          <h2 id="why-title">Why choose Shankh</h2>
          <p className="mt-5 max-w-[52ch] text-lg text-ink">Logistics is a promise made to your customer. These are the things we do to keep it.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {advantages.map((a) => (
              <li key={a.title} className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 transition duration-300 ease-brand hover:border-brand/60 hover:shadow-md">
                <IconBadge icon={a.icon} tone="dark" className="size-11" />
                <h3>{a.title}</h3>
                <p className="text-[0.975rem] text-muted">{a.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
>>>>>>> 5f5274350ed9c4b414bfe37514f182be51294b52
