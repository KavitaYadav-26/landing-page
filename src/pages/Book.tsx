import { PageHero } from '@/components/ui/PageHero'
import { Booking } from '@/sections/Booking'
import { images } from '@/data/images'
import { SITE_NAME, usePageMeta } from '@/hooks/usePageMeta'

export function BookPage() {
  usePageMeta(`Book a Shipment | ${SITE_NAME}`, 'Book a truck online as a customer or broker. Share the route and load and our team calls back with a confirmed rate.')
  return (
    <>
      <PageHero
        crumb="Book shipment"
        title="Book a shipment"
        description="Tell us the route and the load. Our team calls back with a confirmed rate, not an auto-generated estimate."
        image={images.warehouse}
      />
      <Booking />
    </>
  )
}