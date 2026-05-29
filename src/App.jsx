import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './Home/page'
import BlackHoles from './BlackHoles/page'
import Galaxies from './Galaxies/page'
import LifeCycles from './LifeCycles/page'
import SolarSystem from './SolarSystem/page'
import SpaceExploration from './SpaceExploration/page'
import Stargazing from './Stargazing/page'

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/black-holes" element={<BlackHoles />} />
        <Route path="/galaxies" element={<Galaxies />} />
        <Route path="/life-cycles" element={<LifeCycles />} />
        <Route path="/solar-system" element={<SolarSystem />} />
        <Route path="/space-exploration" element={<SpaceExploration />} />
        <Route path="/stargazing" element={<Stargazing />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
