import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { HomePage } from '@/pages/Home'
import { AboutPage } from '@/pages/About'
import { ServicesPage } from '@/pages/Services'
import { NetworkPage } from '@/pages/Network'
import { FleetPage } from '@/pages/Fleet'
import { VehicleDetailPage } from '@/pages/VehicleDetail'
import { BookPage } from '@/pages/Book'
import { ContactPage } from '@/pages/Contact'
import { NotFoundPage } from '@/pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="network" element={<NetworkPage />} />
        <Route path="fleet" element={<FleetPage />} />
        <Route path="fleet/:slug" element={<VehicleDetailPage />} />
        <Route path="book" element={<BookPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}