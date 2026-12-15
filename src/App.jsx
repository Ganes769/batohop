import { Route, Routes } from 'react-router-dom'
import ScrollManager from './components/ScrollManager'
import HomePage from './pages/HomePage'
import HopPage from './pages/HopPage'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/hops/:hopId" element={<HopPage />} />
      </Routes>
    </>
  )
}
