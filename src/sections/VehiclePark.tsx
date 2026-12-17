import { useState } from 'react'
import { ArrowRight, Asterisk } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { vehicles } from '@/data/content'
import { vehicleImages } from '@/data/images'

// import { vehicleSlug } from '@/data/vehicleInfo'

type Vehicle = (typeof vehicles)[number]

/**
 * Vehicle card. ANY image fits automatically, whatever its shape or size. The card looks at the image once it loads:
 *  - shape close to the card (most photos): the photo fills the whole card, only a thin edge may be trimmed. No empty space.
 *  - very different shape (tall / square): the photo is shown whole and a blurred copy of it fills the gaps.
 * Just drop a new image in public/images/ and point to it in data/images.ts. Nothing else to adjust.
 */
function VehicleCard({ v, wide }: { v: Vehicle; wide: boolean }) {
  const [failed, setFailed] = useState(false)
  const [fill, setFill] = useState(false) // true = photo fills the card (cover), false = shown whole (contain)
  const boxRatio = wide ? 16 / 9 : 3 / 2

  /** Photo shape close to the card shape: fill it. Otherwise keep the whole photo. */
  const decideFit = (img: HTMLImageElement) => {
    if (!img.naturalWidth || !img.naturalHeight) return
    const diff = Math.abs(img.naturalWidth / img.naturalHeight / boxRatio - 1)
    setFill(diff <= 0.3)
  }

  return (
    // <Link
    //   to={`/fleet/${vehicleSlug(v.name)}`}
    //   className="group block overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition duration-500 ease-brand hover:shadow-lg"
    // >
    <Link
      to={`/book`}
      className="group block overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition duration-500 ease-brand hover:shadow-lg"
    >
      {/* Photo area: same shape for every card */}
      <span className={`relative block overflow-hidden bg-mist ${wide ? 'aspect-[16/9]' : 'aspect-[3/2]'}`}>
        {failed ? (
          <span className="absolute inset-0 grid place-items-center bg-linear-to-br from-brand-900 to-night font-display text-xl font-bold text-white/60">{v.name}</span>
        ) : (
          <>
            {/* Backdrop: the same photo, blurred, fills every gap */}
            <img
              src={vehicleImages[v.name]}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 size-full scale-125 object-cover blur-2xl transition-opacity duration-300 ${fill ? 'opacity-0' : 'opacity-80'}`}
            />
            {/* The photo itself */}
            <img
              src={vehicleImages[v.name]}
              alt={v.name}
              loading="lazy"
              decoding="async"
              onLoad={(e) => decideFit(e.currentTarget)}
              onError={(e) => {
                console.warn('Image not found:', e.currentTarget.getAttribute('src'))
                setFailed(true)
              }}
              className={`relative size-full transition-transform duration-700 ease-brand group-hover:scale-[1.03] ${fill ? 'object-cover' : 'object-contain'}`}
            />
          </>
        )}

        {/* Hover: best-for text and a button, over the photo area only */}
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-900/85 p-6 text-center text-white opacity-0 transition-opacity duration-500 ease-brand group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="font-display text-2xl font-bold">{v.name}</span>
          <span className="text-[0.95rem] text-white/80">{v.bestFor}</span>
          {/* <span className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2 text-sm font-semibold">View details <ArrowRight size={16} aria-hidden="true" /></span>
        </span> */}
          <span className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2 text-sm font-semibold"> Reserve This Truck<ArrowRight size={16} aria-hidden="true" /></span>
        </span>
      </span>

      {/* Name and capacity, always visible below the photo */}
      <span className="flex items-center justify-between gap-3 border-t border-line px-5 py-4">
        <span className="font-display text-lg font-bold text-ink">{v.name}</span>
        <span className="shrink-0 text-sm font-semibold text-brand-ink">{v.capacity}</span>
      </span>
    </Link>
  )
}

export function VehiclePark() {
  return (
    <Section id="vehicles" labelledBy="vehicles-title">
      <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
        <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Fleet Capabilities
      </p>
      <SectionHeading id="vehicles-title" title="Fleet Capabilities" align="left" description="An extensive range of transport vehicles, equipped to meet diverse cargo requirements and varying load capacities." />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {vehicles.map((v, i) => (
          <Reveal as="li" key={v.name} delay={i * 70} className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <VehicleCard v={v} wide={i >= 3} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
