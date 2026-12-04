import { ClipboardList, PackageCheck, Truck } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Asterisk } from 'lucide-react'

const steps = [
  { icon: ClipboardList, title: 'Receive your load', text: 'Share the route and cargo. We confirm the rate and a verified driver collects it from your pickup point.' },
  { icon: Truck, title: 'Transport on the road', text: 'Your consignment moves on a GPS-tracked vehicle, with trip updates by phone or WhatsApp.' },
  { icon: PackageCheck, title: 'Deliver with proof', text: 'Cargo is handed over at the drop point and you receive signed proof of delivery.' },
]

const keywords = ['Full truck load', 'Part load', 'Heavy cargo', 'Fast delivery', 'GPS tracking']

export function HomeProcess() {
  return (
    <>
      <section id="process" aria-labelledby="process-title" className="bg-night py-10 text-white/75 md:py-14 [&_h2]:text-white [&_h3]:text-white">
        <Container>
          <Reveal className="text-left">
           <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" />Working process
                        </p>
            <h2 id="process-title" className="mt-4">We deliver through a smooth logistics process</h2>
          </Reveal>

          <ol className="relative mt-8 grid gap-8 md:mt-10 lg:grid-cols-3 lg:gap-8">
            <span aria-hidden="true" className="absolute inset-x-[16%] top-[2.75rem] hidden border-t-2 border-dashed border-white/20 lg:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120} className="relative flex flex-col items-center text-center">
                <span className="relative grid size-[5.5rem] place-items-center rounded-full border border-white/15 bg-night shadow-[0_0_0_8px_rgb(255_255_255/0.04)]">
                  <s.icon size={34} strokeWidth={1.5} className="text-brand-300" aria-hidden="true" />
                  <span className="absolute -top-1 -right-1 grid size-8 place-items-center rounded-full bg-brand font-display text-sm font-bold text-white">0{i + 1}</span>
                </span>
                <h3 className="mt-5 text-[1.3rem]">{s.title}</h3>
                <p className="mt-2 max-w-[34ch] text-white/65">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <div aria-hidden="true" className="overflow-hidden border-t border-white/10 bg-night-2 py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max gap-10 whitespace-nowrap font-display text-[clamp(1.5rem,3vw,2.4rem)] font-bold tracking-tight text-transparent uppercase [-webkit-text-stroke:1px_rgb(255_255_255/0.4)] motion-safe:animate-[marquee_40s_linear_infinite]">
          {[0, 1, 2].flatMap((n) => keywords.map((k) => (
            <span key={`${n}${k}`} className="inline-flex items-center gap-10">{k}<span className="size-2.5 rounded-full bg-brand" /></span>
          )))}
        </div>
      </div>
    </>
  )
}