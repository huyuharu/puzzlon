import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import BalancePuzzlePage from './pages/BalancePuzzlePage'
import CubePuzzlePage from './pages/CubePuzzlePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/balance" element={<BalancePuzzlePage />} />
        <Route path="/cube" element={<CubePuzzlePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
