import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Container } from './Container'

interface PageHeroProps {
  title: string
  description: string
  crumb: string
  image: string
  children?: ReactNode
}

export function PageHero({ title, description, crumb, image, children }: PageHeroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative isolate overflow-hidden bg-night pt-[calc(var(--spacing-header)+3rem)] pb-[clamp(3rem,6vw,5rem)] text-white nav:pt-[calc(var(--spacing-header)+var(--spacing-topbar)+3rem)]"
    >
      <img src={image} alt="" aria-hidden="true" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-[50%_60%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-[#07302a]/95 via-night/80 to-night/50" />
      <Container>
        <nav aria-label="Breadcrumb" className="text-sm text-white/70">
          <ol className="flex items-center gap-1.5">
            <li><Link to="/" className="transition-colors hover:text-white">Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li aria-current="page" className="text-white">{crumb}</li>
          </ol>
        </nav>
        <h1 id="page-title" className="mt-6 max-w-[18ch] text-[clamp(2.4rem,5.5vw,4.5rem)] text-white motion-safe:animate-rise">{title}</h1>
        <p className="mt-5 max-w-[40rem] text-[1.1rem] text-white/80 motion-safe:animate-rise [animation-delay:120ms]">{description}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3.5 motion-safe:animate-rise [animation-delay:240ms]">{children}</div>}
      </Container>
    </section>
  )
}