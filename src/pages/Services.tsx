import { PageHero } from '@/components/ui/PageHero'
import { ServicesDetail } from '@/sections/ServicesDetail'
import { Process } from '@/sections/Process'
import { CtaBand } from '@/sections/CtaBand'
import { images } from '@/data/images'
import { SITE_NAME, usePageMeta } from '@/hooks/usePageMeta'

export function ServicesPage() {
  usePageMeta(`Services | ${SITE_NAME}`, 'Full truck load, part load, express, heavy cargo and last-mile road freight from Lucknow.')
  return (
    <>
      <PageHero
        crumb="Services"
        title="What we move, and how"
        description="One team plans the truck, the route and the trip, so your load never waits on a second vendor."
        image={images.hero}
      />
      <ServicesDetail />
      <Process />
      <CtaBand />
    </>
  )
}