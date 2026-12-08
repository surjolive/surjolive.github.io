import { Users, MessageCircle, Gamepad2 } from 'lucide-react'
import Seo from '../components/Seo'
import { socialLinks } from '../services/catalog'

export default function CommunityPage() {
  return <section className="page"><Seo title="Community" description="Connect with the SURJO LIVE community."/><div className="page-heading"><div><span className="eyebrow">SURJO LIVE / Community</span><h1>Community</h1></div><p>Official channels and places to connect.</p></div><div className="feature-grid"><a href={socialLinks.discord} target="_blank" rel="noreferrer"><MessageCircle/><h2>Discord</h2><p>Join the official community server.</p></a><a href={socialLinks.youtube} target="_blank" rel="noreferrer"><Users/><h2>YouTube</h2><p>Follow the official SURJO LIVE channel.</p></a><a href={socialLinks.facebook} target="_blank" rel="noreferrer"><Gamepad2/><h2>Facebook</h2><p>View public posts and updates.</p></a></div></section>
}
