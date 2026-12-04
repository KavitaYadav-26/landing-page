import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { coverage } from '@/data/network'
import { ArrowRight, Asterisk } from 'lucide-react'

export function HomeNetwork() {
  return (
    <Section id="network" labelledBy="network-title">
      <div className="grid items-center gap-[clamp(2rem,6vw,6rem)] lg:grid-cols-2">
        <Reveal variant="left">
            <p className="inline-flex w-fit items-center gap-2 mb-4 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Our Network
                        </p>
          <h2 id="network-title" className="text-[clamp(2rem,3.6vw,3.25rem)] font-light tracking-tight text-ink">
            The Shankh Road Network
          </h2>
          <p className="mt-5 max-w-[48ch] text-[1.1rem] leading-relaxed text-ink">
            {coverage} Every lane is planned from our Lucknow hub, with a confirmed rate and a trip manager from pickup to delivery.
          </p>
          <div className="mt-8">
            <Button variant="gold" size="lg" href="/network" className="rounded-md" icon={<ArrowRight size={18} />}>Explore our Network</Button>
          </div>
        </Reveal>
        <Reveal variant="right">
          <img
            src="/images/network.avif"
            alt="Trucks on the road at night"
            loading="lazy"
            decoding="async"
            className="aspect-video w-full rounded-2xl object-cover mt-5"
          />
        </Reveal>
      </div>
    </Section>
  )
}   