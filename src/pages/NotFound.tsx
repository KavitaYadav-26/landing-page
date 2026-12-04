import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { images } from '@/data/images'
import { SITE_NAME, usePageMeta } from '@/hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta(`Page not found | ${SITE_NAME}`, 'This page does not exist or has moved.')
  return (
    <PageHero
      crumb="Not found"
      title="This page is off the route"
      description="The page you are looking for does not exist or has moved. Start from the home page, or book a shipment directly."
      image={images.hero}
    >
      <Button variant="gold" href="/" size="lg">Go to home page</Button>
      <Button variant="onDark" href="/book" size="lg" icon={<ArrowRight size={18} />}>Book a shipment</Button>
    </PageHero>
  )
}