import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import PrizePage from './pages/PrizePage'
import QRGeneratorPage from './pages/QRGeneratorPage'
import { ADMIN_ROUTE, SCAN_ROUTE } from './config/paths'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path={`${SCAN_ROUTE}/:scanToken`} element={<PrizePage />} />
      <Route path={ADMIN_ROUTE} element={<QRGeneratorPage />} />
    </Routes>
  )
}
