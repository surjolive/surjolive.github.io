import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Menu, Search, X, CirclePlay, Camera, MessageCircle, Gamepad2, Compass, Radio, Clock3 } from 'lucide-react'
import { motion } from 'framer-motion'

const primary = [
  ['Home', '/'], ['Live', '/live'], ['Videos', '/videos'], ['Shorts', '/shorts'], ['Trending', '/trending'], ['Explore', '/explore']
]
const secondary = [
  ['Games', '/games'], ['Creators', '/creators'], ['Community', '/community'], ['About', '/about'], ['Contact', '/contact']
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    navigate(`/explore?q=${encodeURIComponent(query.trim())}`)
  }

  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <NavLink className="brand" to="/" aria-label="SURJO LIVE home">
        <img src="/logo.png" alt="SURJO LIVE" /><span>SURJO LIVE</span>
      </NavLink>
      <button className="icon-button sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
      <nav className="side-nav" aria-label="Primary navigation">
        {primary.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}><Radio />{label}</NavLink>)}
        <p>Discover</p>
        {secondary.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setMenuOpen(false)}><Compass />{label}</NavLink>)}
      </nav>
      <div className="sidebar-social">
        <a href="https://www.youtube.com/@issurjolive" target="_blank" rel="noreferrer" aria-label="YouTube"><CirclePlay /></a>
        <a href="https://www.instagram.com/surjoislive_" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a>
        <a href="https://www.facebook.com/surjoislive" target="_blank" rel="noreferrer" aria-label="Facebook"><MessageCircle /></a>
        <a href="/admin" aria-label="Admin"><Gamepad2 /></a>
      </div>
    </aside>
    {menuOpen && <button className="nav-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}

    <main className="main-shell">
      <header className="topbar">
        <button className="icon-button menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></button>
        <form className="search-form" onSubmit={submit}>
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search videos, creators, games" aria-label="Search" list="search-suggestions" />
          <datalist id="search-suggestions"><option value="Gaming"/><option value="Live streams"/><option value="SURJO LIVE"/></datalist>
        </form>
        <NavLink className="top-watch" to="/videos"><Clock3 size={17}/> Watch</NavLink>
      </header>
      <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: .35}}>
        <Outlet />
      </motion.div>
    </main>
  </div>
}
