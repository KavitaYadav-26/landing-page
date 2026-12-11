import { Hero } from '@/sections/Hero'
// import { Stats } from '@/sections/Stats'
import { Services } from '@/sections/Services'
import { WhyUs } from '@/sections/WhyUs'
// import { Network } from '@/sections/Network'
import { Faq } from '@/sections/Faq'
import { CtaBand } from '@/sections/CtaBand'
import { usePageMeta } from '@/hooks/usePageMeta'
import { HomeAbout, TaglineMarquee } from '@/sections/HomeAbout'
import { VehiclePark } from '@/sections/VehiclePark'
import { HomeProcess } from '@/sections/HomeProcess'
import { HomeNetwork } from '@/sections/HomeNetwork'
import { Testimonials } from '@/sections/Testimonials'

export function HomePage() {
  usePageMeta(
    'Shankh Logistics | Road Freight & Truck Transport from Lucknow',
    'Shankh Logistics offers full truck load, part load, heavy cargo and express road freight across North, Central and West India with GPS-tracked vehicles and verified drivers.',
  )
  return (
    <>
      <Hero />
      <TaglineMarquee />
    <HomeAbout />
      
           <Services  />
            <VehiclePark />
            <HomeProcess />
      <WhyUs />
            
      <HomeNetwork />
      <Faq />
      <Testimonials />
      <CtaBand />
    </>
  )
}