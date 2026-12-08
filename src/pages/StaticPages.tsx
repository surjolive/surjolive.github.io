import { Link } from 'react-router-dom'
import { ArrowRight, CirclePlay, Code2, Camera, MessageCircle, Mail, Music2, Send } from 'lucide-react'
import Seo from '../components/Seo'

function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="page text-page"><Seo title={title} description={`${title} information for SURJO LIVE.`} canonicalPath={`/${title.toLowerCase()}`}/><div className="page-heading"><div><span className="eyebrow">SURJO LIVE / {title}</span><h1>{title}</h1></div></div><div className="text-content">{children}</div></section>
}

export function AboutPage() { return <TextPage title="About"><p>SURJO LIVE is a gaming, streaming, and development brand based in Bangladesh. The site brings official videos, community destinations, and open-source projects together in one place.</p><h2>What we publish</h2><p>Gaming sessions, creator updates, short-form clips, and developer projects including <a href="https://github.com/surjolive/LIZARD" target="_blank" rel="noreferrer">LIZARD, a Rust programming language project</a>.</p><h2>Official channels</h2><p>New videos and Shorts are added from the official YouTube channel. Social links across the site point to SURJO LIVE destinations.</p><Link className="inline-link" to="/blog">Read creator stories <ArrowRight size={16}/></Link></TextPage> }
export function ContactPage() { return <TextPage title="Contact"><p>For collaborations, community questions, and project inquiries, contact SURJO LIVE through the official channels below.</p><div className="contact-grid">
  <a href="mailto:surjolivemailbox@gmail.com?subject=SURJO%20LIVE%20inquiry"><Mail/><span><strong>Email</strong><small>surjolivemailbox@gmail.com</small></span><ArrowRight/></a>
  <a href="https://www.youtube.com/@issurjolive" target="_blank" rel="noreferrer"><CirclePlay/><span><strong>YouTube</strong><small>Videos, Shorts, and streams</small></span><ArrowRight/></a>
  <a href="https://www.instagram.com/surjoislive_" target="_blank" rel="noreferrer"><Camera/><span><strong>Instagram</strong><small>@surjoislive_</small></span><ArrowRight/></a>
  <a href="https://www.tiktok.com/@surjoislive" target="_blank" rel="noreferrer"><Music2/><span><strong>TikTok</strong><small>@surjoislive</small></span><ArrowRight/></a>
  <a href="https://www.facebook.com/surjoislive" target="_blank" rel="noreferrer"><MessageCircle/><span><strong>Facebook</strong><small>SURJO LIVE</small></span><ArrowRight/></a>
  <a href="https://discord.gg/Et777hb6aU" target="_blank" rel="noreferrer"><Send/><span><strong>Discord</strong><small>Join the community</small></span><ArrowRight/></a>
  <a href="https://t.me/surjoislive" target="_blank" rel="noreferrer"><Send/><span><strong>Telegram</strong><small>@surjoislive</small></span><ArrowRight/></a>
  <a href="https://github.com/surjolive" target="_blank" rel="noreferrer"><Code2/><span><strong>GitHub</strong><small>Open-source projects</small></span><ArrowRight/></a>
</div><h2>Business inquiries</h2><p>Include your name, organization, the reason for reaching out, and any relevant links. Please do not send passwords, account recovery codes, or private credentials.</p></TextPage> }
export function PrivacyPage() { return <TextPage title="Privacy"><p>This static site does not collect API secrets or account credentials. The watch history and catalog drafts are stored only in your browser using localStorage.</p><h2>Third-party embeds</h2><p>YouTube, Twitch, and Facebook embeds may apply their own cookies and privacy policies when loaded. The site loads embedded players only on watch or player surfaces.</p></TextPage> }
export function TermsPage() { return <TextPage title="Terms"><p>Content and logos remain property of their respective owners. Public social links open official third-party platforms.</p><h2>Availability</h2><p>Catalog entries marked unavailable do not contain verified embed sources and should not be considered live or published media.</p></TextPage> }
export function NotFoundPage() { return <TextPage title="404"><p>This route does not exist.</p><Link className="button primary" to="/">Return home</Link></TextPage> }
