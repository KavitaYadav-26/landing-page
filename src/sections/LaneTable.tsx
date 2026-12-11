import { useState } from 'react'
import { ArrowRight, MapPin, Asterisk } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

/* EDIT ME: table ki lanes yahin se aati hain, apne hisaab se naam likho.
   from / to : jo naam table me dikhana hai
   region    : filter tab ka naam (jitne alag region likhoge, utne tabs ban jayenge)
   distance  : jo text dikhana hai, jaise '420 km' ya '450-500 km'
   Ye sirf table ke liye hai. Map ka data alag hai (data/network.ts). */
const lanes = [
  { from: 'Ambala', to: 'Chennai', region: 'North India' },
  { from: 'Goa', to: 'Nagpur', region: 'West India',  },
  { from: 'Pune', to: 'Goa', region: 'West India',  },
  { from: 'Delhi', to: 'Bangalore', region: 'North India' },
  { from: 'Delhi', to: 'Chennai', region: 'North India',  },
  { from: 'Chennai', to: 'Gurgaon', region: 'South India',  },
  { from: 'Bangalore', to: 'Noida', region: 'South India', },
  { from: 'Ludhiana', to: 'Chennai', region: 'North India', },
  { from: 'Moga', to: 'Chennai', region: 'North India',  },
  { from: 'Dehradun', to: 'Coimbatore', region: 'North India', },
  { from: 'Firozabad', to: 'Mysore', region: 'North India', },
  { from: 'Goa', to: 'Kundli', region: 'West India',  },
]

const tabs = ['All', ...Array.from(new Set(lanes.map((l) => l.region)))]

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
            <h2 id="lanes-title" className="mt-4">Our lanes across India</h2>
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
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Freight lanes across India</caption>
            <thead>
              <tr className="border-b border-line bg-mist/60 text-sm text-muted">
                <th scope="col" className="px-3 py-4 font-semibold sm:px-6">Lane</th>
                <th scope="col" className="hidden px-6 py-4 font-semibold sm:table-cell">Region</th>
                {/* <th scope="col" className="px-3 py-4 font-semibold whitespace-nowrap sm:px-6">Approx. distance</th> */}
                <th scope="col" className="px-3 py-4 text-right font-semibold sm:px-6">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((l) => (
                <tr key={`${l.from}-${l.to}`} className="border-b border-line transition-colors last:border-0 hover:bg-mist/50">
                  <td className="px-3 py-5 sm:px-6">
                    <span className="flex items-center gap-3">
                      <span className="hidden size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-ink sm:grid"><MapPin size={17} aria-hidden="true" /></span>
                      <span>
                        <span className="flex flex-wrap items-center gap-x-1.5 font-display text-[1.05rem] font-semibold text-ink">
                          {l.from} <ArrowRight size={15} className="text-muted" aria-hidden="true" /> {l.to}
                        </span>
                        {/* Chhoti screen par Region column chhupa hai, isliye yahin dikhate hain */}
                        <span className="mt-0.5 block text-xs text-muted sm:hidden">{l.region}</span>
                      </span>
                    </span>
                  </td>
                  <td className="hidden px-6 py-5 text-muted sm:table-cell">{l.region}</td>
                  {/* <td className="px-3 py-5 font-medium whitespace-nowrap text-ink sm:px-6">{l.distance}</td> */}
                  <td className="px-3 py-5 text-right sm:px-6">
                    <a href="/book" className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-brand-ink hover:underline">Get a quote <ArrowRight size={15} aria-hidden="true" /></a>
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