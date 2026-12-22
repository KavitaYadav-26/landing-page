import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ContactForm } from '@/components/ContactForm'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { company } from '@/data/content'

/** Open now? Mon to Sat, 8 am to 8 pm India time. Update if `company.hours` changes. */
function useOpenNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date())
  const day = parts.find((p) => p.type === 'weekday')?.value
  const hour = Number(parts.find((p) => p.type === 'hour')?.value) % 24
  return day !== 'Sun' && hour >= 8 && hour < 20
}

// const mapsQuery = encodeURIComponent(company.address)
const mapsQuery = '26.84112907669017,81.00076847543717'

interface Channel { icon: LucideIcon; label: string; value: string; href: string; external?: boolean }
const channels: Channel[] = [
  { icon: Phone, label: 'Call us', value: `${company.phone}\n${company.phone2}`, href: company.phoneHref },
  { icon: Mail, label: 'Operation mail', value: company.operationalEmail, href: `mailto:${company.operationalEmail}` },
  { icon: Mail, label: 'Official Email', value: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: 'Visit our office', value: company.address, href: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`, external: true },
]

export function Contact() {
  const open = useOpenNow()
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-mist py-section">
      <Container>
        {/* Heading + open status */}
        <Reveal className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {/* <p className="inline-flex rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold text-brand-ink">Contact us</p> */}
            <h2 id="contact-title" className="mt-4">Contact Shankh Logistics</h2>

            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
              For shipment enquiries, transportation requirements, our team is ready to assist. Get in touch with us or
              visit our <Link to="/book" className="font-semibold text-brand-ink underline underline-offset-4">booking page</Link> to submit your vehicle request.
            </p>

          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <p className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold ${open ? 'border-brand bg-brand-50 text-brand-ink' : 'border-line bg-surface text-muted'}`}>
              <span className="relative flex size-2.5"><span className={`absolute inline-flex size-full rounded-full ${open ? 'bg-brand motion-safe:animate-ping' : 'bg-muted/50'}`} /><span className={`relative inline-flex size-2.5 rounded-full ${open ? 'bg-brand' : 'bg-muted/60'}`} /></span>
              {open ? 'Our team is online now' : 'Office closed, we reply when we open'}
            </p>
            <p className="flex items-center gap-2 text-sm text-muted"><Clock3 size={16} className="text-brand-ink" aria-hidden="true" />{company.hours}</p>
          </div>
        </Reveal>

        {/* Contact channels */}
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ icon: Icon, label, value, href, external }, i) => (
            <Reveal as="li" key={label} delay={i * 70}>
              <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-sm transition duration-300 ease-brand hover:-translate-y-1 hover:border-brand/60 hover:shadow-md">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-white transition-colors duration-300 group-hover:bg-gold"><Icon size={22} strokeWidth={1.75} aria-hidden="true" /></span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[0.8rem] text-muted">{label}</span>
                  <span className="font-display text-[0.98rem] leading-snug font-semibold text-ink whitespace-pre-line [overflow-wrap:anywhere]">{value}</span>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-muted transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-ink" />
              </a>
            </Reveal>
          ))}
        </ul>

        {/* Form + Map */}
        <Reveal className="mt-10 grid items-stretch gap-5 md:mt-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-3xl border border-line bg-surface p-[clamp(1.5rem,3.5vw,2.5rem)] shadow-md">
            <h3 className="mb-1 text-2xl">Send us a message</h3>
            <p className="mb-6 text-muted">Tell us what you need and we will call you back.</p>
            <ContactForm />
          </div>

          <div className="relative isolate min-h-[24rem] overflow-hidden rounded-3xl border border-line bg-surface shadow-md">

            <iframe
              title="Shankh Logistics office location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.9630011001273!2d81.00076847543717!3d26.84112907669017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be30c5ffcfa33%3A0xcfa1e79bc7b34848!2sShankh%20Tower!5e0!3m2!1sen!2sin!4v1797912390885!5m2!1sen!2sin"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />

            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface/95 p-4 shadow-lg backdrop-blur">
              <p className="flex min-w-0 items-start gap-2.5 text-[0.92rem] text-ink">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                <span className="[overflow-wrap:anywhere]">{company.address}</span>
              </p>
              {/* <a href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-night">
                Get directions <ArrowUpRight size={15} aria-hidden="true" />
              </a> */}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-night"
              >
                Get directions
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}