import { ArrowRight, Asterisk, BadgeCheck, Headset, Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Counter } from '@/sections/HomeAbout'
import { aboutText, company } from '@/data/content'
import { images } from '@/data/images'

/** Left image. Shown whole (never cropped), in its own shape. */
const aboutImage = images.aboutTruck2

const features = [
    { icon: BadgeCheck, title: 'Verified drivers', text: 'Background-checked, experienced drivers on every route we run, with GPS-tracked vehicles.' },
    { icon: Headset, title: 'Trip support', text: 'A trip manager shares updates by phone or WhatsApp until your cargo is delivered.' },
]

export function AboutIntro() {
    return (
        <section id="about" aria-labelledby="about-intro-title" className="py-section">
            <Container>
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
                    {/* Left: pill, heading, image (stays in view while the right side scrolls) */}
                    <Reveal variant="left" className="flex flex-col lg:sticky lg:top-28 lg:self-start">
                        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> About us
                        </p>
                        <h2 id="about-intro-title" className="mt-5 max-w-[18ch] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.08] font-bold tracking-tight text-brand-900 dark:text-brand">
                            Moving freight across India, with care
                        </h2>
                        <div className="mt-8 overflow-hidden rounded-3xl bg-mist shadow-lg">
                            <img
                                src={aboutImage}
                                alt="Flatbed truck carrying heavy cargo"
                                loading="lazy"
                                decoding="async"
                                className="block h-auto w-full"
                            />
                        </div>
                    </Reveal>

                    {/* Right: text, stat cards, features, button */}
                    <Reveal variant="right" className="flex flex-col">
                        <div className="mb-8 max-w-[60ch] space-y-4 text-lg text-muted">
                            {aboutText.map((para) => <p key={para}>{para}</p>)}
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="relative isolate flex min-h-[12.5rem] flex-col justify-between overflow-hidden rounded-3xl p-6 text-white">
                                <img src={images.hero} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />
                                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-night/90 via-night/50 to-night/30" />
                                <span aria-hidden="true" className="absolute top-0 right-0 size-9 rounded-bl-3xl bg-surface" />
                                <p className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none font-bold"><Counter to={22} suffix=" t" /></p>
                                <p className="text-lg leading-snug font-medium">Heaviest load<br />we move</p>
                            </div>
                            <div className="relative isolate flex min-h-[12.5rem] flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-brand-900 via-night to-night p-6 text-white">
                                <img src={images.aboutTruck} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 -z-20 size-full object-cover" />
                                <span aria-hidden="true" className="absolute -top-10 left-1/3 -z-10 size-40 rounded-full bg-brand/30 blur-3xl" />
                                <span aria-hidden="true" className="absolute top-0 right-0 size-9 rounded-bl-3xl bg-surface" />
                                <p className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none font-bold"><Counter to={5} /></p>
                                <p className="text-lg leading-snug font-medium">Vehicle classes<br />on the road</p>
                            </div>
                        </div>

                        <ul className="mt-6 divide-y divide-line">
                            {features.map((f) => (
                                <li key={f.title} className="grid items-center gap-x-5 gap-y-3 py-7 first:pt-4 sm:grid-cols-[auto_minmax(0,11rem)_1fr]">
                                    <span className="grid size-[4.25rem] place-items-center rounded-full bg-linear-to-b from-brand-300 to-brand text-brand-900 shadow-[0_8px_20px_-8px_var(--color-brand)] dark:shadow-none">
                                        <f.icon size={28} strokeWidth={1.6} aria-hidden="true" />
                                    </span>
                                    <h3 className="text-[1.4rem] leading-tight font-semibold text-ink">{f.title}</h3>
                                    <p className="text-[0.98rem] leading-relaxed text-charcoal">{f.text}</p>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-5 pt-4">
                            <Button variant="gold" size="lg" href="/book" icon={<ArrowRight size={18} />} className="rounded-full!">Book Your Requirements</Button>
                            <a href={company.phoneHref} className="group block">
                                <span className="flex items-center gap-2 text-sm text-muted">
                                    <Phone size={16} className="text-brand-ink" />
                                    Call us
                                </span>
                                <span className="block font-display text-[1.6rem] leading-tight font-bold text-ink transition-colors group-hover:text-brand-ink">{company.phone}</span>
                            </a>
                        </div>
                    </Reveal>
                </div>
            </Container>
        </section>
    )
}