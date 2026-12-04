import { useState } from 'react'
import { ArrowRight, MapPin, Asterisk } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { corridors, hub, straightKm } from '@/data/network'

const tabs = ['All', ...corridors.map((c) => c.region)]
const lanes = corridors.flatMap((c) => c.cities.map((city) => ({ ...city, region: c.region, km: straightKm(hub, city) })))

export function LaneTable() {
  const [tab, setTab] = useState('All')
  const rows = tab === 'All' ? lanes : lanes.filter((l) => l.region === tab)

  return (
    <section id="lanes" aria-labelledby="lanes-title" className="bg-mist py-section">
      <Container>
        <Reveal className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
           <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Lanes 
                        </p>
            <h2 id="lanes-title" className="mt-4">Lanes out of Lucknow</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">Pick a region to see where we run. Every quote is confirmed by a person before anything moves.</p>
          </div>
          <Button variant="gold" href="/book" icon={<ArrowRight size={18} />}>Get a quote</Button>
        </Reveal>

        <div role="group" aria-label="Filter lanes by region" className="mb-5 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${tab === t ? 'border-night bg-night text-white' : 'border-line bg-surface text-ink hover:border-brand'}`}
            >
              {t}
            </button>
          ))}
        </div>

        <Reveal className="overflow-x-auto rounded-3xl border border-line bg-surface shadow-sm">
          <table className="w-full min-w-[34rem] border-collapse text-left">
            <caption className="sr-only">Freight lanes from Lucknow</caption>
            <thead>
              <tr className="border-b border-line bg-mist/60 text-sm text-muted">
                <th scope="col" className="px-6 py-4 font-semibold">Lane</th>
                <th scope="col" className="px-6 py-4 font-semibold">Region</th>
                <th scope="col" className="px-6 py-4 font-semibold">Approx. distance</th>
                <th scope="col" className="px-6 py-4"><span className="sr-only">Action</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((l) => (
                <tr key={l.name} className="border-b border-line transition-colors last:border-0 hover:bg-mist/50">
                  <td className="px-6 py-5">
                    <span className="flex items-center gap-3 font-display text-[1.05rem] font-semibold text-ink">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-ink"><MapPin size={17} aria-hidden="true" /></span>
                      {hub.name} <ArrowRight size={15} className="text-muted" aria-hidden="true" /> {l.name}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-muted">{l.region}</td>
                  <td className="px-6 py-5 font-medium text-ink">about {l.km} km</td>
                  <td className="px-6 py-5 text-right">
                    <a href="/book" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline">Get a quote <ArrowRight size={15} aria-hidden="true" /></a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-4 text-sm text-muted">Distance is in a straight line. Road distance and transit time are confirmed on your quote.</p>
      </Container>
    </section>
  )
}