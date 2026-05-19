import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './pages/HomePage';
import { ProblemView } from './pages/ProblemView';
import { AdminLogin } from './pages/Admin';
import { AdminEditor } from './pages/AdminEditor';
import './index.css';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Main Layout containing Sidebar */}
          <Route path="/" element={<><Sidebar /><HomePage /></>} />
          
          {/* Content Pages */}
          <Route path="/problem/:slug" element={<ProblemView />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/edit/:slug" element={<AdminEditor />} />
          
          {/* About or 404 */}
          <Route path="/about" element={
            <div className="py-12 px-6 max-w-3xl">
              <h1 className="text-2xl font-bold mb-4">About ArchiveOJ</h1>
              <p className="text-gray-700 leading-relaxed mb-4">
                ArchiveOJ is a static, classic-style competitive programming problem archive perfectly suited for personal algorithmic libraries, HSG (Học Sinh Giỏi) collections, and university ICPC groups.
              </p>
              <p className="text-gray-700 leading-relaxed">
                It supports LaTeX rendering, syntax highlighting, and local persistence without needing a backend. You can use it hosted on GitHub Pages or Cloudflare Pages instantly.
              </p>
            </div>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

