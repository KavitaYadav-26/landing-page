import { Outlet } from 'react-router-dom'
import { WhatsAppFab } from '@/components/ui/WhatsAppFab'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { AuthModal } from '@/components/auth/AuthModal'

export function Layout() {
  return (
    <>
      <a
        className="absolute top-[-4rem] left-4 z-[200] rounded-sm bg-ink px-4 py-2.5 text-white transition-[top] duration-200 ease-brand focus:top-4"
        href="#main"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <ScrollProgress />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <AuthModal />
      <WhatsAppFab />
    </>
  )
}