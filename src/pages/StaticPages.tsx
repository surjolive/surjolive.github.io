import Seo from '../components/Seo'

function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="page text-page"><Seo title={title} description={`${title} information for SURJO LIVE.`}/><div className="page-heading"><div><span className="eyebrow">SURJO LIVE / {title}</span><h1>{title}</h1></div></div><div className="text-content">{children}</div></section>
}

export function AboutPage() { return <TextPage title="About"><p>SURJO LIVE is a gaming, streaming, and development brand based in Bangladesh.</p><h2>What we publish</h2><p>Gaming content, creator updates, development projects, and public community links.</p></TextPage> }
export function ContactPage() { return <TextPage title="Contact"><p>For public inquiries, reach SURJO LIVE through official social channels.</p><div className="contact-links"><a href="mailto:surjolivemailbox@gmail.com">Email SURJO LIVE</a><a href="https://github.com/surjolive" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.facebook.com/surjoislive" target="_blank" rel="noreferrer">Facebook</a></div></TextPage> }
export function PrivacyPage() { return <TextPage title="Privacy"><p>This static site does not collect API secrets or account credentials. The watch history and catalog drafts are stored only in your browser using localStorage.</p><h2>Third-party embeds</h2><p>YouTube, Twitch, and Facebook embeds may apply their own cookies and privacy policies when loaded. The site loads embedded players only on watch or player surfaces.</p></TextPage> }
export function TermsPage() { return <TextPage title="Terms"><p>Content and logos remain property of their respective owners. Public social links open official third-party platforms.</p><h2>Availability</h2><p>Catalog entries marked unavailable do not contain verified embed sources and should not be considered live or published media.</p></TextPage> }
export function NotFoundPage() { return <TextPage title="404"><p>This route does not exist.</p><a className="button primary" href="/">Return home</a></TextPage> }
