import { PageHero } from '@/components/ui/PageHero'
import { Network } from '@/sections/Network'
import { LaneTable } from '@/sections/LaneTable'
import { CtaBand } from '@/sections/CtaBand'
import { images } from '@/data/images'
import { SITE_NAME, usePageMeta } from '@/hooks/usePageMeta'

export function NetworkPage() {
  usePageMeta(`Our Network | ${SITE_NAME}`, 'Freight lanes from our Lucknow hub to cities across North, Central and West India.')
  return (
    <>
      <PageHero
        crumb="Our network"
        title="Lanes from Lucknow across India"
        description="A Lucknow hub with daily and weekly lanes to cities across North, Central and West India."
        image={images.hero}
      />
      <Network />
      <LaneTable />
      <CtaBand />
    </>
  )
}