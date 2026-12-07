import { ArrowRight, Asterisk } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { vehicles } from '@/data/content'
import { vehicleImages } from '@/data/images'
import { vehicleSlug } from '@/data/vehicleInfo'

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
            <Link to={`/fleet/${vehicleSlug(v.name)}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-mist shadow-sm transition duration-500 ease-brand hover:shadow-lg">
              <span className="absolute inset-0 grid place-items-center bg-linear-to-br from-brand-900 to-night font-display text-xl font-bold text-white/60">{v.name}</span>
              <img
                src={vehicleImages[v.name]}
                alt={v.name}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  console.warn('Image not found:', e.currentTarget.getAttribute('src'))
                  e.currentTarget.style.visibility = 'hidden'
                }}
                className="relative size-full object-cover transition-transform duration-700 ease-brand group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-surface/95 px-5 py-3.5 backdrop-blur transition-transform duration-500 ease-brand group-hover:translate-y-full">
                <span className="font-display text-lg font-bold text-ink">{v.name}</span>
                <span className="text-sm font-semibold text-brand-ink">{v.capacity}</span>
              </span>
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-900/85 p-6 text-center text-white opacity-0 transition-opacity duration-500 ease-brand group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="font-display text-2xl font-bold">{v.name}</span>
                <span className="text-[0.95rem] text-white/80">{v.bestFor}</span>
                <span className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2 text-sm font-semibold">View details <ArrowRight size={16} aria-hidden="true" /></span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}