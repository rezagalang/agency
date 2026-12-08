import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { ChevronRight, ExternalLink, LayoutDashboard, LogOut, Mail, Menu, Image as ImageIcon, X } from 'lucide-react'
import { api } from '../../lib/api.js'
import Icon from '../../components/common/Icon.jsx'
import { crumbsFor, modules, sectionDefs, settingDefs } from '../config.js'
import { fetchMe } from '../lib.js'

const link = ({ isActive }) => `flex items-center gap-3 px-3 py-2 text-sm ${isActive ? 'bg-navy text-white' : 'text-heading hover:bg-white'}`
const group = (t) => <p className="mb-1 mt-6 px-3 text-xs font-semibold text-body">{t}</p>

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const nav = useNavigate()
  const qc = useQueryClient()
  const { data: user } = useQuery({ queryKey: ['me'], queryFn: fetchMe, staleTime: 5 * 60_000 })
  const { data: unread = 0 } = useQuery({
    queryKey: ['admin', 'messages', 'unread-count'],
    queryFn: () => api.get('/admin/messages', { params: { pageSize: 1 } }).then((r) => r.data.unread),
    refetchInterval: 60_000,
  })
  useEffect(() => setOpen(false), [pathname])

  const logout = async () => {
    await api.post('/auth/logout').catch(() => {})
    qc.clear()
    nav('/admin/login', { replace: true })
  }

  const sidebar = (
    <nav aria-label="Admin" className="p-3">
      <NavLink to="/admin" end className={link}><LayoutDashboard size={16} />Dasbor</NavLink>
      <NavLink to="/admin/messages" className={link}><Mail size={16} />Pesan{unread > 0 && <span className="ml-auto rounded-full bg-accent px-2 text-xs text-white">{unread}</span>}</NavLink>
      {group('Konten beranda')}
      {Object.entries(sectionDefs).filter(([, d]) => !d.group).map(([k, d]) => <NavLink key={k} to={`/admin/sections/${k}`} className={link}>{d.title}</NavLink>)}
      {group('Konten halaman About')}
      {Object.entries(sectionDefs).filter(([, d]) => d.group === 'about').map(([k, d]) => <NavLink key={k} to={`/admin/sections/${k}`} className={link}>{d.title}</NavLink>)}
      {group('Konten halaman kontak')}
      {Object.entries(sectionDefs).filter(([, d]) => d.group === 'contact').map(([k, d]) => <NavLink key={k} to={`/admin/sections/${k}`} className={link}>{d.title}</NavLink>)}
      {group('Koleksi')}
      {Object.entries(modules).map(([k, m]) => <NavLink key={k} to={`/admin/${k}`} className={link}><Icon name={m.icon} size={16} strokeWidth={1.75} />{m.title}</NavLink>)}
      {group('Situs')}
      {Object.entries(settingDefs).map(([k, d]) => <NavLink key={k} to={`/admin/settings/${k}`} className={link}>{d.title}</NavLink>)}
      <NavLink to="/admin/media" className={link}><ImageIcon size={16} />Pustaka media</NavLink>
    </nav>
  )

  const crumbs = crumbsFor(pathname)
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="sticky top-0 hidden h-screen overflow-y-auto border-r border-line bg-soft lg:block">
        <div className="border-b border-line px-6 py-5 text-lg font-semibold text-heading">Admin</div>
        {sidebar}
      </aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-navy-deep/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-soft">
            <button className="m-3 p-1" aria-label="Tutup menu" onClick={() => setOpen(false)}><X size={20} /></button>
            {sidebar}
          </aside>
        </div>
      )}
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-white px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button className="p-1 lg:hidden" aria-label="Buka menu" onClick={() => setOpen(true)}><Menu size={22} /></button>
            <nav aria-label="Navigasi remah roti" className="flex items-center gap-1 text-sm">
              <Link to="/admin" className="hover:text-accent">Admin</Link>
              {crumbs.map((c, i) => (
                <span key={c} className="flex items-center gap-1"><ChevronRight size={14} aria-hidden="true" /><span className={i === crumbs.length - 1 ? 'font-medium text-heading' : ''}>{c}</span></span>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="/" target="_blank" rel="noreferrer" className="hidden items-center gap-1 hover:text-accent sm:flex">Lihat situs <ExternalLink size={14} /></a>
            <span className="hidden text-heading sm:inline">{user?.name}</span>
            <button onClick={logout} className="flex items-center gap-1 hover:text-accent"><LogOut size={16} />Keluar</button>
          </div>
        </header>
        <main className="p-4 lg:p-8"><Outlet /></main>
      </div>
    </div>
  )
}