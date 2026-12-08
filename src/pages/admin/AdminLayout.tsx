import { NavLink, Outlet } from 'react-router-dom'
import { BookOpen, LayoutDashboard, Settings, Video } from 'lucide-react'
import Seo from '../../components/Seo'

const sections = [
  { to: '/admin', label: 'Overview', Icon: LayoutDashboard, end: true },
  { to: '/admin/videos', label: 'Videos', Icon: Video },
  { to: '/admin/blogs', label: 'Stories', Icon: BookOpen },
  { to: '/admin/settings', label: 'Settings', Icon: Settings },
]

export default function AdminLayout() {
  return <section className="page admin-page">
    <Seo title="Creator Studio" description="Local catalog and story drafting tools for SURJO LIVE." canonicalPath="/admin" />
    <div className="page-heading">
      <div><span className="eyebrow">SURJO LIVE / Creator Studio</span><h1>Creator Studio</h1></div>
      <p>Prepare public catalog updates for repository review.</p>
    </div>
    <nav className="admin-tabs" aria-label="Creator Studio">
      {sections.map(({ to, label, Icon, end }) => <NavLink key={to} to={to} end={end}>
        <Icon size={17} aria-hidden="true" />{label}
      </NavLink>)}
    </nav>
    <div className="admin-content"><Outlet /></div>
  </section>
}
