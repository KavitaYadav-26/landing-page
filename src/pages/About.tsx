import { PageHero } from '@/components/ui/PageHero'
import { AboutIntro } from '@/sections/AboutIntro'
import { HomeProcess } from '@/sections/HomeProcess'
import { Director } from '@/sections/Director'
import { Team } from '@/sections/Team'
import { Testimonials } from '@/sections/Testimonials'
import { CtaBand } from '@/sections/CtaBand'
import { images } from '@/data/images'
import { SITE_NAME, usePageMeta } from '@/hooks/usePageMeta'

export function AboutPage() {
  usePageMeta(`About Us | ${SITE_NAME}`, 'Who Shankh Logistics is, how we handle freight, and the people behind the company.')
  return (
    <>
      <PageHero
        crumb="About us"
        title="About us"
        description="Who we are, how a booking moves from first call to signed delivery, and who leads the company."
        image={images.hero}
      />
      <AboutIntro />
      
      <Director />
      {/* <Team /> */}
      <HomeProcess />
      <Testimonials />
      <CtaBand />
    </>
  )
}