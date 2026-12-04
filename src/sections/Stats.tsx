import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { stats } from '@/data/home'

export function Stats() {
  return (
    <section aria-label="At a glance" className="border-b border-line bg-surface">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="border-line px-[clamp(0.75rem,2vw,2rem)] py-8 first:pl-0 max-lg:odd:border-r max-lg:nth-[n+3]:border-t lg:border-r lg:last:border-r-0">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-[clamp(1.9rem,3.6vw,2.9rem)] leading-none font-bold tracking-tight text-brand-ink">{s.value}</dd>
              <p className="mt-2 text-[0.92rem] leading-snug text-muted">{s.label}</p>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}