import { Navigate, Route, Routes } from 'react-router-dom'
import SiteShell from './components/layout/SiteShell'
import IndexPage from './pages/IndexPage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import VisualPage from './pages/VisualPage'
import ResearchPage from './pages/ResearchPage'
import JournalPage from './pages/JournalPage'
import ArticlePage from './pages/ArticlePage'
import AboutPage from './pages/AboutPage'
import HistoryPage from './pages/HistoryPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteShell />}>
        <Route path="/" element={<IndexPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/visual" element={<VisualPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/research/:slug" element={<ArticlePage kind="research" />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:slug" element={<ArticlePage kind="journal" />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/about/history" element={<Navigate to="/history" replace />} />
        <Route path="/index" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
