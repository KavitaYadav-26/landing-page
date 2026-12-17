import { ArrowRight, Asterisk, LocateFixed } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { TruckArt } from '@/components/ui/TruckArt'
import type { TruckKind } from '@/components/ui/TruckArt'
import { industries, vehicles } from '@/data/content'
import { vehicleSlug } from '@/data/vehicleInfo'

/** Cartoon and load bar follow the order of `vehicles` in content.ts (smallest to largest), so renaming a vehicle never breaks anything. */
const kinds: TruckKind[] = ['mini', 'small', 'medium', 'large', 'flatbed']
/** Upper end of each capacity, in tonnes, to size the load bar. Change if the capacities change. */
const maxTonnes = [1, 5, 10, 18, 25]
const SCALE = 25

export function Fleet() {
  return (
    <section id="fleet" aria-labelledby="fleet-title" className="py-section">
      <Container>
        <Reveal className="mb-10 max-w-3xl">
          <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Our fleet
          </p>
          <h2 id="fleet-title">A vehicle for every load</h2>
          <p className="mt-4 max-w-[60ch] text-[1.1rem] leading-relaxed text-charcoal">
            Capacities below are typical. We confirm the exact vehicle and body type when we quote.
          </p>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Intro card */}
          <Reveal as="li" className="sm:col-span-2 lg:col-span-1">
            <div className="relative isolate flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-3xl bg-night p-8 text-white">
              <span aria-hidden="true" className="absolute -top-16 -right-12 -z-10 size-64 rounded-full bg-brand/25 blur-3xl" />
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-brand-300 backdrop-blur">
                <LocateFixed size={16} aria-hidden="true" /> GPS-tracked, driver-verified
              </span>
              <div>
                <p className="font-display text-[1.7rem] leading-tight font-bold text-white">From a mini truck to a 25 tonne trailer, one team plans it.</p>
                <div className="mt-6">
                  <Button variant="gold" href="/book" icon={<ArrowRight size={18} />}>Book a vehicle</Button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Vehicle cards */}
          {vehicles.map((v, i) => {
            const t = maxTonnes[Math.min(i, maxTonnes.length - 1)]
            return (
              <Reveal as="li" key={v.name} delay={i * 70}>
                <Link
                  to={`/fleet/${vehicleSlug(v.name)}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-300 hover:border-brand"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <TruckArt kind={kinds[Math.min(i, kinds.length - 1)]} className="size-full transition-transform duration-700 ease-brand group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[1.3rem]">{v.name}</h3>
                    <p className="mt-1 font-display text-2xl font-bold tracking-tight text-brand-ink">{v.capacity}</p>
                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-mist" role="img" aria-label={`Load capacity up to ${t} tonnes on a ${SCALE} tonne scale`}>
                      <span className="block h-full rounded-full bg-linear-to-r from-brand-300 to-brand" style={{ width: `${(t / SCALE) * 100}%` }} />
                    </div>
                    <p className="mt-4 text-[0.95rem] leading-snug text-muted">{v.bestFor}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-ink">
                      View details <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </ul>

        {/* Industries */}
        <Reveal className="mt-12 md:mt-14">
          <h3 className="mb-4 text-lg">Industries we move freight for</h3>
          <ul className="flex flex-wrap gap-2">
            {industries.map((n) => (
              <li key={n} className="rounded-full border border-line bg-mist px-4 py-1.5 text-[0.9rem] font-semibold text-charcoal">{n}</li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}