import { Routes, Route, NavLink } from 'react-router-dom'
import Landing from './pages/Landing'
import Video from './pages/Video'
import Comments from './pages/Comments'
import Tokenomics from './pages/Tokenomics'
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <NavLink to="/" className="nav-logo">$HEIST</NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/video">Video</NavLink>
          <NavLink to="/comments">Comments</NavLink>
          <NavLink to="/tokenomics">Tokenomics</NavLink>
        </div>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/video" element={<Video />} />
          <Route path="/comments" element={<Comments />} />
          <Route path="/tokenomics" element={<Tokenomics />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
