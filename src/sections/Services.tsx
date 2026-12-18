<<<<<<< HEAD
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { serviceCards } from '@/data/home'
import { Asterisk } from 'lucide-react'
import { MAP_H, MAP_W, indiaOutline, project } from '@/data/network'

const outline =
  indiaOutline
    .map(([lon, lat], i) => {
      const [x, y] = project(lon, lat)
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ') + ' Z'

export function Services({
  showAllLink = true,
}: {
  showAllLink?: boolean
}) {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative isolate overflow-hidden py-section"
    >
      {/* Dotted India Map */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        className="pointer-events-none absolute top-1/2 right-0 -z-10 w-[48%] -translate-y-1/2 text-brand/20 max-lg:hidden"
      >
        <defs>
          <pattern id="svc-dots" width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="6.5" cy="6.5" r="2.6" fill="currentColor" />
          </pattern>
          <clipPath id="svc-india">
            <path d={outline} />
          </clipPath>
        </defs>
        <rect width={MAP_W} height={MAP_H} fill="url(#svc-dots)" clipPath="url(#svc-india)" />
      </svg>

      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
          {/* Left Content */}
          <Reveal variant="left">
           <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Our services
                        </p>

            <h2
              id="services-title"
              className="mt-4 max-w-[16ch] text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-bold tracking-tight text-ink uppercase"
            >
              Road freight services we provide to our customers
            </h2>

            <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-relaxed text-charcoal">
              We offer flexible road freight services to meet diverse transportation requirements. From Full Truckload (FTL) to Part Truckload (PTL), our reliable transport network ensures efficient cargo movement, timely deliveries, and dependable service across every route.
            </p>
             {showAllLink && (
              <div className="mt-10">
                <Button variant="gold" size="lg" href="/services" icon={<ArrowRight size={18} />}>
                  View all services
                </Button>
              </div>
            )}
          </Reveal>

          {/* Services List + Button */}
          <div>
            <ul className="divide-y divide-ink/80">
              {serviceCards.map((s, i) => (
                <Reveal
                  as="li"
                  key={s.title}
                  delay={i * 80}
                  className="grid grid-cols-[4.5rem_1fr] items-center gap-5 py-4 first:pt-0 last:pb-4 sm:grid-cols-[5.5rem_1fr] sm:gap-6"
                >
                  <s.icon size={52} strokeWidth={0.9} className="text-ink" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-[1.3rem] font-semibold tracking-tight text-ink">{s.title}</h3>
                    <p className="mt-1 max-w-[40ch] text-[0.98rem] leading-relaxed text-charcoal">{s.description}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

           
          </div>
        </div>
      </Container>
    </section>
  )
}
=======
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { serviceCards } from '@/data/home'

/** Bento layout: wide and narrow cards alternate so the grid has rhythm. */
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

export function Services() {
  return (
    <Section id="services" tone="mist" labelledBy="services-title">
      <SectionHeading id="services-title" title="Our Services" description="Road freight, dedicated trucks, storage and distribution, planned by one team around your load." />
      <ul className="grid gap-5 lg:grid-cols-12">
        {serviceCards.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 80} className={spans[i]}>
            <a href="#booking" className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl bg-night shadow-sm transition duration-500 ease-brand hover:-translate-y-1 hover:shadow-lg lg:min-h-[26rem]">
              <img src={s.image} alt={s.alt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-brand group-hover:scale-105" />
              <span className="absolute inset-0 bg-linear-to-t from-night/95 via-night/40 to-night/5" aria-hidden="true" />
              <span className="absolute top-5 left-5 grid size-12 place-items-center rounded-2xl bg-gold text-white shadow-lg"><s.icon size={24} strokeWidth={1.75} aria-hidden="true" /></span>
              <span className="absolute top-5 right-5 grid size-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-white"><ArrowUpRight size={18} aria-hidden="true" /></span>
              <span className="relative flex flex-col gap-2 p-7 text-white">
                <h3 className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-white">{s.title}</h3>
                <p className="max-w-[44ch] text-[0.98rem] leading-snug text-white/75">{s.description}</p>
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
>>>>>>> 5f5274350ed9c4b414bfe37514f182be51294b52
