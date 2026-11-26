import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import Home from './pages/Home.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import NotFound from './pages/NotFound.jsx';
import Spinner from './components/Spinner.jsx';

// Admin code is split into its own chunk so visitors never download it.
const AdminLogin = lazy(() => import('./admin/AdminLogin.jsx'));
const RequireAuth = lazy(() => import('./admin/RequireAuth.jsx'));
const AdminLayout = lazy(() => import('./admin/AdminLayout.jsx'));
const Dashboard = lazy(() => import('./admin/Dashboard.jsx'));
const ProfileEditor = lazy(() => import('./admin/ProfileEditor.jsx'));
const CollectionPage = lazy(() => import('./admin/CollectionPage.jsx'));
const Messages = lazy(() => import('./admin/Messages.jsx'));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<Spinner fullscreen />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<RequireAuth />}>
            <Route element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="profile" element={<ProfileEditor />} />
              <Route path="messages" element={<Messages />} />
              <Route path=":collection" element={<CollectionPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
);
