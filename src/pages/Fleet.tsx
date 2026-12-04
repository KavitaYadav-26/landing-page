import { PageHero } from '@/components/ui/PageHero'
import { VehicleSelector } from '@/sections/VehicleSelector'
import { FleetStandards } from '@/sections/FleetStandards'
import { CtaBand } from '@/sections/CtaBand'
import { images } from '@/data/images'
import { SITE_NAME, usePageMeta } from '@/hooks/usePageMeta'

export function FleetPage() {
  usePageMeta(`Fleet | ${SITE_NAME}`, 'Trucks from mini trucks to 32 ft multi-axle and flatbed trailers, GPS-tracked with verified drivers.')
  return (
    <>
      <PageHero
        crumb="Fleet"
        title="A truck for every load"
        description="From a mini truck to a 25 tonne trailer. We confirm the exact vehicle when we quote."
        image={images.fleet}
      />
      <VehicleSelector />
      <FleetStandards />
      <CtaBand />
    </>
  )
}