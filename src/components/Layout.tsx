import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Menu, Search, X, CirclePlay, Camera, MessageCircle, Gamepad2, Compass, Radio, Clock3, UserRound, Home, Video, Film, Flame, BookOpen, Users, Info, Mail, Settings, Music2, Send, Code2 } from 'lucide-react'

const primary = [
  { label: 'Home', path: '/', Icon: Home },
  { label: 'Live', path: '/live', Icon: Radio },
  { label: 'Videos', path: '/videos', Icon: Video },
  { label: 'Shorts', path: '/shorts', Icon: Film },
  { label: 'Trending', path: '/trending', Icon: Flame },
  { label: 'Explore', path: '/explore', Icon: Compass },
  { label: 'Stories', path: '/blog', Icon: BookOpen },
]
const secondary = [
  { label: 'Games', path: '/games', Icon: Gamepad2 },
  { label: 'Creators', path: '/creators', Icon: Users },
  { label: 'Community', path: '/community', Icon: MessageCircle },
  { label: 'About', path: '/about', Icon: Info },
  { label: 'Contact', path: '/contact', Icon: Mail },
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
        {primary.map(({ label, path, Icon }) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}><Icon aria-hidden="true" />{label}</NavLink>)}
        <p>Discover</p>
        {secondary.map(({ label, path, Icon }) => <NavLink key={path} to={path} onClick={() => setMenuOpen(false)}><Icon aria-hidden="true" />{label}</NavLink>)}
      </nav>
      <div className="sidebar-social">
        <a href="https://www.youtube.com/@issurjolive" target="_blank" rel="noreferrer" aria-label="YouTube"><CirclePlay /></a>
        <a href="https://www.instagram.com/surjoislive_" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a>
        <a href="https://www.facebook.com/surjoislive" target="_blank" rel="noreferrer" aria-label="Facebook"><MessageCircle /></a>
        <a href="https://www.tiktok.com/@surjoislive" target="_blank" rel="noreferrer" aria-label="TikTok"><Music2 /></a>
        <a href="https://t.me/surjoislive" target="_blank" rel="noreferrer" aria-label="Telegram"><Send /></a>
        <NavLink to="/admin" aria-label="Creator Studio"><Settings /></NavLink>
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
        <NavLink className="top-blog" to="/blog"><BookOpen size={17}/> Stories</NavLink>
        <NavLink className="top-watch" to="/videos"><Clock3 size={17}/> Watch</NavLink>
        <NavLink className="account-button" to="/account" aria-label="Community account"><UserRound /></NavLink>
      </header>
      <div>
        <Outlet />
        <footer className="site-footer">
          <div className="footer-main">
            <NavLink className="footer-brand" to="/" aria-label="SURJO LIVE home">
              <img src="/logo.png" alt="" />
              <span><strong>SURJO LIVE</strong><small>Gaming, streams, and creator stories from Bangladesh.</small></span>
            </NavLink>
            <nav className="footer-links" aria-label="Footer navigation">
              <NavLink to="/videos">Videos</NavLink><NavLink to="/shorts">Shorts</NavLink><NavLink to="/blog">Stories</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink><NavLink to="/admin">Creator Studio</NavLink>
            </nav>
            <div className="footer-social" aria-label="Official social links">
              <a href="https://www.youtube.com/@issurjolive" target="_blank" rel="noreferrer" aria-label="YouTube"><CirclePlay /></a>
              <a href="https://www.instagram.com/surjoislive_" target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a>
              <a href="https://www.facebook.com/surjoislive" target="_blank" rel="noreferrer" aria-label="Facebook"><MessageCircle /></a>
              <a href="https://github.com/surjolive" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 /></a>
            </div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} SURJO LIVE</span><span>Independent creator platform</span><div><NavLink to="/privacy">Privacy</NavLink><NavLink to="/terms">Terms</NavLink></div></div>
        </footer>
      </div>
    </main>
  </div>
}
