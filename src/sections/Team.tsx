// import { ArrowRight } from 'lucide-react'
// import { Button } from '@/components/ui/Button'
// import { Container } from '@/components/ui/Container'
// import { Reveal } from '@/components/ui/Reveal'
// import { Asterisk } from 'lucide-react'

// /* EDIT ME: client ki asli team. Photo ke liye file public/images/team/ mein rakho, jaise '/images/team/ravi.jpg'. Khali ho to initials dikhte hain. */
// const team = [
//   { name: 'Team member', role: 'Operations Manager', photo: '' },
//   // { name: 'Team member', role: 'Fleet Coordinator', photo: '' },
//   // { name: 'Team member', role: 'Customer Support', photo: '' },
//   // { name: 'Team member', role: 'Accounts', photo: '' },
// ]

// const initials = (n: string) => n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()

// export function Team() {
//   return (
//     <section id="team" aria-labelledby="team-title" className="bg-mist py-section">
//       <Container>
//         <Reveal className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
//           <div className="max-w-2xl">
//             <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
//                             <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Our team
//                         </p>
//             <h2 id="team-title" className="mt-4"> Meet our expert team members</h2>
//             <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">The people who plan your trip, track it and call you back.</p>
//           </div>
//           <Button variant="gold" href="/contact" icon={<ArrowRight size={18} />}>Contact us</Button>
//         </Reveal>

//         <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {team.map((m, i) => (
//             <Reveal as="li" key={m.role} delay={i * 80}>
//               <div className="group overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition duration-300 ease-brand hover:-translate-y-1 hover:shadow-lg">
//                 {m.photo ? (
//                   <img src={m.photo} alt={m.name} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
//                 ) : (
//                   <div className="grid aspect-[4/5] w-full place-items-center bg-linear-to-br from-brand-900 to-night font-display text-6xl font-bold text-white/70" role="img" aria-label={`${m.name}, photo to be added`}>{initials(m.name)}</div>
//                 )}
//                 <div className="p-5">
//                   <h3 className="text-[1.2rem]">{m.name}</h3>
//                   <p className="mt-1 text-[0.95rem] text-brand-ink">{m.role}</p>
//                 </div>
//               </div>
//             </Reveal>
//           ))}
//         </ul>
//       </Container>
//     </section>
//   )
// }






import { useState } from 'react'
import { ArrowRight, Asterisk, Users } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

const teamPhoto = '/images/team.jpg'

export function Team() {
  const [failed, setFailed] = useState(false)

  return (
    <section id="team" aria-labelledby="team-title" className="bg-mist py-section">
      <Container>
        <Reveal className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand-ink">
              <Asterisk size={16} strokeWidth={3} className="text-brand" aria-hidden="true" /> Our team
            </p>
            <h2 id="team-title" className="mt-4">Meet our expert team members</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">The people who plan your trip, track it and call you back.</p>
          </div>
          <Button variant="gold" href="/contact" icon={<ArrowRight size={18} />}>Contact us</Button>
        </Reveal>

        <Reveal>
          <div className="h-[13rem] overflow-hidden rounded-3xl bg-night shadow-lg sm:h-[16rem] md:h-[30rem]">
            {failed ? (
              <div className="grid size-full place-items-center bg-linear-to-br from-brand-900 to-night" role="img" aria-label="Team photo to be added">
                <Users size={72} strokeWidth={1} className="text-white/30" aria-hidden="true" />
              </div>
            ) : (
              <img
                src={teamPhoto}
                alt="The Shankh Logistics team"
                loading="lazy"
                decoding="async"
                onError={() => { console.warn('Image not found:', teamPhoto); setFailed(true) }}
                className="size-full object-cover object-top"
              />
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}