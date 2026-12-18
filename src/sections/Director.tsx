import { Asterisk, Quote } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

/* EDIT ME: client ke director ki asli details. Photo ke liye file public/images/ mein rakho. */
const director = {
  name: 'Sharvan Kumar Vishwakarma',
  role: 'Director, Shankh Logistics',
  photo: '/images/boss/director.jpeg', // khali ('') karoge to initials dikhte hain.
  message: [
    'At Shankh Logistics, moving freight is not just a service for us — it is a responsibility we take seriously. When you trust us with your cargo, you trust us with your deadlines, your customers, and your reputation.',
    'I founded Shankh Logistics in 2022 with a clear vision to bring a new level of reliability to the transport industry. Through disciplined planning and a focus on operational excellence, we have grown rapidly. Today, our network is powered by a robust fleet of over 300 trucks, serving businesses across the length and breadth of India.',
'We plan every route with care and keep you informed from pickup to delivery. Thank you for your trust. We look forward to growing with you.'
  ],
}

const initials = director.name.split(' ').map((w) => w[0]).slice(0, 2).join('')

export function Director() {
  return (
    <Section id="director" tone="mist" labelledBy="director-title">
      <div className="grid items-center gap-[clamp(2rem,6vw,6rem)] lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal variant="left">
           <p className="inline-flex w-fit items-center gap-2 mb-5 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
            <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Our director
          </p>
          {director.photo ? (
            <img src={director.photo} alt={director.name} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-3xl object-cover object-top shadow-lg" />
          ) : (
            <div className="grid aspect-[4/5] w-full place-items-center rounded-3xl bg-linear-to-br from-brand-900 to-night font-display text-8xl font-bold text-white/80 shadow-lg" role="img" aria-label={`${director.name}, photo to be added`}>{initials}</div>
          )}
        </Reveal>
        <Reveal variant="right">
         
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