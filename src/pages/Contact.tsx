import { PageHero } from '@/components/ui/PageHero'
import { Contact } from '@/sections/Contact'
import { Faq } from '@/sections/Faq'
import { images } from '@/data/images'
import { SITE_NAME, usePageMeta } from '@/hooks/usePageMeta'

export function ContactPage() {
  usePageMeta(`Contact Us | ${SITE_NAME}`, 'Call, message on WhatsApp or write to Shankh Logistics, Gomti Nagar Extension, Lucknow.')
  return (
    <>
      <PageHero
        crumb="Contact"
        title="We pick up the phone"
        description="Call, message on WhatsApp or write to us. Answers to common questions are below the form."
        image={images.hero}
      />
      <Contact />
      <Faq />
    </>
  )
}