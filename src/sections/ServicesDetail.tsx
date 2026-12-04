import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { services } from '@/data/content'
import { serviceImages } from '@/data/images'

/** Photo tile. If the photo is missing it falls back to a dark box with the icon, so the layout never breaks. */
function ServiceImage({ src, title, Icon, flip }: { src?: string; title: string; Icon: LucideIcon; flip: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative isolate min-h-[15rem] overflow-hidden rounded-2xl bg-linear-to-br from-brand-900 to-night ${flip ? 'lg:order-2' : ''}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={() => { console.warn('Image not found:', src); setFailed(true) }}
          className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 ease-brand group-hover/card:scale-105"
        />
      ) : (
        <Icon size={72} strokeWidth={1.1} className="absolute inset-0 m-auto text-white/30" aria-hidden="true" />
      )}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-night/50 via-transparent to-transparent" />
      <span className="absolute top-4 left-4 grid size-12 place-items-center rounded-xl bg-brand text-white shadow-lg">
        <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
      </span>
    </div>
  )
}

export function ServicesDetail() {
  return (
    <Section id="services-detail" labelledBy="services-detail-title">
      <SectionHeading
        id="services-detail-title"
        title="Our road freight services"
        description="Every service is planned by one team: the vehicle, the route and the trip, with a confirmed rate before we move."
      />

      <div className="grid gap-6 lg:gap-10">
        {services.map((s, i) => (
          <Reveal key={s.title} className="group/card grid gap-6 rounded-3xl border border-line bg-surface p-4 shadow-sm sm:p-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch lg:gap-10">
            <ServiceImage src={serviceImages[s.title]} title={s.title} Icon={s.icon} flip={i % 2 === 1} />

            <div className="flex flex-col justify-center my-2 px-1 py-2 lg:px-4">
              <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 max-w-[56ch] text-[1.05rem] leading-relaxed text-muted">{s.description}</p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 rounded-xl bg-mist px-4 py-3 text-[0.95rem] font-medium text-ink">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white"><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Button variant="gold" href="/book" icon={<ArrowRight size={18} />}>Get a quote</Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}