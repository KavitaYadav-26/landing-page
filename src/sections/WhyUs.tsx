import { LocateFixed } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { advantages } from '@/data/home'
import { images } from '@/data/images'
import { Asterisk } from 'lucide-react'

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="py-section">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal variant="left">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 mb-5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Why Choose us
                        </p>
            <div className="relative mt-3">
              <img
                src={images.whyShankh}
                alt="Flatbed truck carrying heavy cargo on the highway"
                loading="lazy"
                decoding="async"
                className="aspect-[6/4] w-full rounded-3xl object-cover shadow-lg"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lg sm:bottom-5 sm:left-5">
                <span className="grid size-10 place-items-center rounded-xl bg-brand text-white"><LocateFixed size={20} aria-hidden="true" /></span>
                <p className="font-display leading-tight font-semibold text-ink">GPS-tracked<span className="block text-sm font-medium text-muted">on every trip</span></p>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" className="lg:pt-[3.4rem]">
            <h2 id="why-title" className="max-w-[18ch]">Why businesses choose Shankh</h2>
            <p className="mt-4 max-w-[50ch] text-[1.05rem] leading-relaxed text-muted">
              Logistics is a promise made to your customer. These are the things we do to keep it.
            </p>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {advantages.map((a) => (
                <li key={a.title} className="flex gap-4 rounded-2xl border border-line bg-surface p-4 transition duration-300 ease-brand hover:border-brand/60 hover:shadow-md">
                  <IconBadge icon={a.icon} tone="dark" className="size-11 shrink-0" />
                  <div>
                    <h3 className="text-[1.1rem]">{a.title}</h3>
                    <p className="mt-1 text-[0.95rem] leading-snug text-muted">{a.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}