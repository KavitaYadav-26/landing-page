<<<<<<< HEAD
import { PhoneCall, Asterisk } from 'lucide-react'
import { Accordion } from '@/components/ui/Accordion'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { company, faqs } from '@/data/content'

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-section">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:gap-14">
          <Reveal variant="left">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> FAQs
                        </p>
            <h2 id="faq-title" className="mt-4 max-w-[14ch]">Questions, answered</h2>
            <p className="mt-4 max-w-[38ch] text-[1.05rem] leading-relaxed text-muted">
              Can&apos;t find what you need? Call us and a person will pick up.
            </p>
            <a href={company.phoneHref} className="group mt-6 inline-flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-gold text-white transition-colors group-hover:bg-brand"><PhoneCall size={20} aria-hidden="true" /></span>
              <span className="text-sm text-muted">Call us<span className="block font-display text-lg font-bold text-ink">{company.phone}</span></span>
            </a>
          </Reveal>

          <Reveal variant="right">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Container>
    </section>
=======
import { Accordion } from '@/components/ui/Accordion'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { faqs } from '@/data/content'

export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid items-start gap-[clamp(1.5rem,5vw,4.5rem)] lg:grid-cols-[0.8fr_1.4fr]">
        <SectionHeading
          id="faq-title"
          title="Questions, answered"
          description="Can't find what you need? Call us and a person will pick up."
          align="stack"
          flush
        />
        <Accordion items={faqs} />
      </div>
    </Section>
>>>>>>> 5f5274350ed9c4b414bfe37514f182be51294b52
  )
}