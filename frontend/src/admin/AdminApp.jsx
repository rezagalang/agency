import { Routes, Route } from 'react-router-dom'
import ToastProvider from './ToastProvider.jsx'
import AdminGuard from './layout/AdminGuard.jsx'
import AdminLayout from './layout/AdminLayout.jsx'
import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ListPage from './pages/ListPage.jsx'
import ContentEditorPage from './pages/ContentEditorPage.jsx'
import MediaPage from './pages/MediaPage.jsx'
import MessagesPage from './pages/MessagesPage.jsx'

export default function AdminApp() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route element={<AdminGuard />}>
          <Route element={<AdminLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="sections/:key" element={<ContentEditorPage kind="sections" />} />
            <Route path="settings/:key" element={<ContentEditorPage kind="settings" />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path=":module" element={<ListPage />} />
          </Route>
        </Route>
      </Routes>
    </ToastProvider>
  )
}