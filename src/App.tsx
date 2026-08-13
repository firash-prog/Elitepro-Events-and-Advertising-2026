import { Routes, Route } from 'react-router'
import { I18nProvider } from '@/i18n'
import HomePage from '@/pages/HomePage'
import ServicePage from '@/pages/ServicePage'
import ServicesIndexPage from '@/pages/ServicesIndexPage'
import LocationPage from '@/pages/LocationPage'

export default function App() {
  return (
    <I18nProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ar" element={<HomePage />} />
        <Route path="/services" element={<ServicesIndexPage />} />
        <Route path="/ar/services" element={<ServicesIndexPage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/ar/services/:slug" element={<ServicePage />} />
        <Route path="/locations/:slug" element={<LocationPage />} />
        <Route path="/ar/locations/:slug" element={<LocationPage />} />
      </Routes>
    </I18nProvider>
  )
}
