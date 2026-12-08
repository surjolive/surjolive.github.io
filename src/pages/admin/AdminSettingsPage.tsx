import { ExternalLink, Code2, ShieldAlert } from 'lucide-react'
import Seo from '../../components/Seo'

export default function AdminSettingsPage() {
  return <div className="admin-settings">
    <Seo title="Studio Settings" description="Publishing and account security information for SURJO LIVE Creator Studio." canonicalPath="/admin/settings" />
    <div className="admin-subheading"><div><span className="eyebrow">Configuration</span><h2>Publishing settings</h2></div></div>
    <div className="admin-notice"><ShieldAlert aria-hidden="true" /><div><strong>No password login on GitHub Pages</strong><p>This site is public and client-side. A password embedded here would be visible to every visitor. Secure admin access requires a private authentication provider and a server-side publishing API.</p></div></div>
    <div className="admin-settings-links">
      <a href="https://github.com/surjolive/surjolive.github.io/actions" target="_blank" rel="noreferrer"><Code2 aria-hidden="true" /><span><strong>Automation runs</strong><small>Check the Pages deploy and daily YouTube catalog sync.</small></span><ExternalLink aria-hidden="true" /></a>
      <a href="https://github.com/surjolive/surjolive.github.io/tree/main/public/data" target="_blank" rel="noreferrer"><Code2 aria-hidden="true" /><span><strong>Public site data</strong><small>Reviewed catalogs and blog entries live in the repository.</small></span><ExternalLink aria-hidden="true" /></a>
    </div>
  </div>
}
