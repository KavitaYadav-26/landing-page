import { Quote, Star } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Asterisk } from 'lucide-react'

/* EDIT ME: SIRF asli customers ke asli reviews (unki ijazat se). Neeche ka text placeholder hai, ise live mat karna. */
const reviews = [
  { name: 'Customer name', role: 'Company, City', rating: 5, text: 'Placeholder: yahan customer ka asli review aayega.' },
  { name: 'Customer name', role: 'Company, City', rating: 5, text: 'Placeholder: yahan customer ka asli review aayega.' },
  { name: 'Customer name', role: 'Company, City', rating: 5, text: 'Placeholder: yahan customer ka asli review aayega.' },
]

const initials = (n: string) => n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-section">
      <Container>
        <Reveal className="mb-8 max-w-2xl">
         <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" />Testimonials
                        </p>
          <h2 id="testimonials-title" className="mt-4">Real stories from our real customers</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">What businesses say about moving their freight with us.</p>
        </Reveal>

        <ul className="grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal as="li" key={i} delay={i * 80}>
              <figure className="flex h-full flex-col gap-5 rounded-2xl border border-line bg-surface p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <Quote size={30} className="text-brand" aria-hidden="true" />
                  <span className="flex gap-0.5 text-amber-400" aria-label={`${r.rating} out of 5`}>
                    {Array.from({ length: r.rating }).map((_, n) => <Star key={n} size={16} className="fill-current" aria-hidden="true" />)}
                  </span>
                </div>
                <blockquote className="text-[1.02rem] leading-relaxed text-ink">{r.text}</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-4">
                  <span className="grid size-11 place-items-center rounded-full bg-night font-display font-bold text-white">{initials(r.name)}</span>
                  <span><span className="block font-display font-semibold text-ink">{r.name}</span><span className="text-sm text-muted">{r.role}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}