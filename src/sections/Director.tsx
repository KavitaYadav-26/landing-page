import { Quote } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { Asterisk } from 'lucide-react'

/* EDIT ME: client ke director ki asli details. Photo ke liye file public/images/ mein rakho. */
const director = {
  name: 'Director Name',
  role: 'Director, Shankh Logistics',
  photo: '', // jaise '/images/director.jpg'. Khali ho to initials dikhte hain.
  message: [
    'Placeholder: Write the director’s own message here. Do not use fabricated quotes attributed to anyone.',
'Two or three short paragraphs are sufficient: explain why the company was founded and what promise it makes to its customers.',
  ],
}

const initials = director.name.split(' ').map((w) => w[0]).slice(0, 2).join('')

export function Director() {
  return (
    <Section id="director" tone="mist" labelledBy="director-title">
      <div className="grid items-center gap-[clamp(2rem,6vw,6rem)] lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal variant="left">
          {director.photo ? (
            <img src={director.photo} alt={director.name} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lg" />
          ) : (
            <div className="grid aspect-[4/5] w-full place-items-center rounded-3xl bg-linear-to-br from-brand-900 to-night font-display text-8xl font-bold text-white/80 shadow-lg" role="img" aria-label={`${director.name}, photo to be added`}>{initials}</div>
          )}
        </Reveal>
        <Reveal variant="right">

          {/* <p className="inline-flex rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold text-brand-ink">
            
            Our director</p> */}
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
                            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Our director
                        </p>
          <h2 id="director-title" className="mt-5">Meet the person behind Shankh</h2>
          <Quote size={40} className="mt-8 text-brand" aria-hidden="true" />
          <div className="mt-3 grid max-w-[56ch] gap-4 text-lg leading-relaxed text-ink">
            {director.message.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-8 border-t border-line pt-6">
            <p className="font-display text-xl font-bold text-ink">{director.name}</p>
            <p className="text-muted">{director.role}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}