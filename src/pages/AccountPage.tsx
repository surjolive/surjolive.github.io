import { useState } from 'react'
import { LogOut, UserRound, ShieldCheck } from 'lucide-react'
import Seo from '../components/Seo'

type CommunityProfile = { name: string; handle: string }

export default function AccountPage() {
  const [name, setName] = useState('')
  const [handle, setHandle] = useState('')
  const [profile, setProfile] = useState<CommunityProfile | null>(() => {
    try {
      const stored = localStorage.getItem('surjo-community-profile')
      return stored ? JSON.parse(stored) as CommunityProfile : null
    } catch {
      return null
    }
  })

  const createProfile = (event: React.FormEvent) => {
    event.preventDefault()
    const next = { name: name.trim(), handle: handle.trim().replace(/^@/, '') }
    if (!next.name || !next.handle) return
    localStorage.setItem('surjo-community-profile', JSON.stringify(next))
    setProfile(next)
  }

  const signOut = () => {
    localStorage.removeItem('surjo-community-profile')
    setProfile(null)
  }

  return <section className="page account-page">
    <Seo title="Community account" description="Create a local SURJO LIVE community profile. No password or secure account is implied." />
    <div className="page-heading"><div><span className="eyebrow">Community profile</span><h1>Player ID</h1></div><p>A browser-only profile for preferences and community identity.</p></div>
    <div className="account-grid">
      {profile ? <div className="profile-card"><div className="profile-avatar"><UserRound /></div><div><span>Community member</span><h2>{profile.name}</h2><p>@{profile.handle}</p></div><button className="button secondary" type="button" onClick={signOut}><LogOut />Clear local profile</button></div> : <form className="account-form" onSubmit={createProfile}><h2>Create local profile</h2><label>Display name<input value={name} onChange={(event) => setName(event.target.value)} required maxLength={40} placeholder="Your gaming name" /></label><label>Community handle<input value={handle} onChange={(event) => setHandle(event.target.value)} required maxLength={24} placeholder="playername" /></label><button className="button primary" type="submit"><UserRound />Create profile</button></form>}
      <aside className="account-security"><ShieldCheck /><h2>Static account notice</h2><p>This free GitHub Pages version stores only a display profile in this browser. It does not provide password login, private accounts, cloud sync, or secure authentication.</p><p>Secure signup requires an external authentication provider or backend; never enter passwords or private keys here.</p></aside>
    </div>
  </section>
}
