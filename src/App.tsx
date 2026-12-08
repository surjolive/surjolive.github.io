import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import WatchPage from './pages/WatchPage'
import ShortsPage from './pages/ShortsPage'
import CommunityPage from './pages/CommunityPage'
import { CreatorsPage, CreatorProfilePage, GamesPage } from './pages/CreatorsGamesPage'
import { AboutPage, ContactPage, PrivacyPage, TermsPage, NotFoundPage } from './pages/StaticPages'
import AdminPage from './pages/AdminPage'
import AccountPage from './pages/AccountPage'
import { BlogArticlePage, BlogIndexPage } from './pages/BlogPages'
import AdminLayout from './pages/admin/AdminLayout'
import AdminOverviewPage from './pages/admin/AdminOverviewPage'
import AdminBlogsPage from './pages/admin/AdminBlogsPage'
import AdminSettingsPage from './pages/admin/AdminSettingsPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function CreatorProfile() {
  const { id } = useParams()
  return <CreatorProfilePage id={id || ''} />
}

export default function App() {
  return <BrowserRouter>
    <ScrollToTop />
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="live" element={<CatalogPage title="Live" source="streams" description="Public live platform catalog. Live status is only shown for verified sources." />} />
        <Route path="videos" element={<CatalogPage title="Videos" description="Browse the SURJO LIVE public video catalog." />} />
        <Route path="shorts" element={<ShortsPage />} />
        <Route path="trending" element={<CatalogPage title="Trending" description="Catalog-sorted official and public SURJO LIVE media." />} />
        <Route path="explore" element={<CatalogPage title="Explore" description="Search and filter the complete media catalog." />} />
        <Route path="games" element={<GamesPage />} />
        <Route path="creators" element={<CreatorsPage />} />
        <Route path="creator/:id" element={<CreatorProfile />} />
        <Route path="community" element={<CommunityPage />} />
        <Route path="blog" element={<BlogIndexPage />} />
        <Route path="blog/:slug" element={<BlogArticlePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="watch/:id" element={<WatchPage />} />
        <Route path="watch" element={<Navigate to="/videos" replace />} />
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="videos" element={<AdminPage />} />
          <Route path="blogs" element={<AdminBlogsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
        <Route path="account" element={<AccountPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
}
