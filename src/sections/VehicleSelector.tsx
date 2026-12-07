import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Asterisk } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { vehicles } from '@/data/content'
import { vehicleImages } from '@/data/images'

/** Upper end of each capacity, in tonnes, to size the load bar. Matches `vehicles` in content.ts. */
const maxTonnes: Record<string, number> = { 'Mini truck': 1, '14–17 ft truck': 5, '18–22 ft truck': 10, '32 ft multi-axle': 18, 'Flatbed / trailer': 25 }
const SCALE = 25

function VehicleCard({ name, capacity, bestFor, n }: { name: string; capacity: string; bestFor: string; n: number }) {
  const src = vehicleImages[name]
  const [ok, setOk] = useState(true)
  const t = maxTonnes[name] ?? 10
  return (
    <Link
      to="/book"
      aria-label={`Book a ${name}`}
      className="group relative isolate flex aspect-[3/4] w-[78vw] max-w-[21rem] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-brand-900 to-night p-6 text-white shadow-lg transition duration-500 ease-brand hover:-translate-y-1.5 hover:shadow-2xl sm:w-[19rem]"
    >
      {src && ok && (
        <img src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" onError={() => { console.warn('Image not found:', src); setOk(false) }} className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-brand group-hover:scale-105" />
      )}
      {(!src || !ok) && (
        <span aria-hidden="true" className="absolute -right-3 bottom-24 -z-10 font-display text-[9rem] leading-none font-extrabold text-transparent [-webkit-text-stroke:2px_rgb(255_255_255/0.14)]">0{n}</span>
      )}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/50 to-night/10" />

      <div className="flex items-start justify-between">
        <span className="font-display text-sm font-semibold tracking-[0.2em] text-white/70">0{n}</span>
        <span className="grid size-10 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur transition duration-300 group-hover:border-brand group-hover:bg-brand"><ArrowUpRight size={18} aria-hidden="true" /></span>
      </div>

      <div>
        <h3 className="font-display text-[1.6rem] leading-tight font-bold tracking-tight text-white">{name}</h3>
        <p className="mt-1 font-display text-xl font-bold text-brand-300">{capacity}</p>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15" role="img" aria-label={`Up to ${t} tonnes on a ${SCALE} tonne scale`}>
          <span className="block h-full rounded-full bg-linear-to-r from-brand-300 to-brand" style={{ width: `${(t / SCALE) * 100}%` }} />
        </div>
        <p className="mt-4 text-[0.95rem] leading-snug text-white/75">{bestFor}</p>
      </div>
    </Link>
  )
}

export function VehicleSelector() {
  const row = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => row.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })

  return (
    <section id="vehicles" aria-labelledby="vehicles-title" className="py-section">
      <Container>
        <Reveal className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Our fleet
                        </p>
            <h2 id="vehicles-title" className="mt-4">Choose your vehicle</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">Five sizes, from city deliveries to heavy trailers. We confirm the exact vehicle and body type when we quote.</p>
          </div>
          <div className="hidden gap-3 sm:flex">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous vehicles" className="grid size-12 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"><ArrowLeft size={20} aria-hidden="true" /></button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next vehicles" className="grid size-12 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"><ArrowRight size={20} aria-hidden="true" /></button>
          </div>
        </Reveal>

        <div ref={row} className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pt-2 pb-6 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
          {vehicles.map((v, i) => (
            <VehicleCard key={v.name} name={v.name} capacity={v.capacity} bestFor={v.bestFor} n={i + 1} />
          ))}
        </div>
      </Container>
    </section>
  )
}