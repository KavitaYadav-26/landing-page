import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { features, industries } from '@/data/content'
import { Asterisk } from 'lucide-react'

export function FleetStandards() {
  return (
    <section id="standards" aria-labelledby="standards-title" className="bg-mist py-section">
      <Container>
        <Reveal className="mb-8 max-w-2xl">
         <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> On every trip
                        </p>
          <h2 id="standards-title" className="mt-4">Whatever the size, the same standards</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">Every vehicle is matched to your cargo, loaded carefully and followed until delivery.</p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 70}>
              <div className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-6 transition duration-300 ease-brand hover:-translate-y-1 hover:border-brand/60 hover:shadow-md">
                <span className="grid size-12 place-items-center rounded-xl bg-night text-white"><f.icon size={24} strokeWidth={1.6} aria-hidden="true" /></span>
                <h3 className="text-[1.15rem]">{f.title}</h3>
                <p className="text-[0.95rem] leading-snug text-muted">{f.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 md:mt-14">
          <h3 className="mb-4 text-lg">Industries we move freight for</h3>
          <ul className="flex flex-wrap gap-2">
            {industries.map((n) => <li key={n} className="rounded-full border border-line bg-surface px-4 py-1.5 text-[0.9rem] font-semibold text-charcoal">{n}</li>)}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}