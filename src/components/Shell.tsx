import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bell, BookOpen, BarChart3, Compass, Home, LogOut, Menu, Search, Settings2, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { navGroups } from '../data/content';

const icons = { home: Home, compass: Compass, 'book-open': BookOpen, chart: BarChart3 };
export function Shell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const title = navGroups.flatMap(g => g.items).find(i => i.path === location.pathname)?.label ?? 'Learner Studio';
  const isImmersive = ['/player', '/conversation', '/assist', '/decision'].includes(location.pathname);
  if (isImmersive) return <div className="immersive-shell"><Outlet /></div>;
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand-lockup"><div className="brand-mark">S</div><div><div className="brand-name">S.C.R.I.P.T.</div><div className="brand-sub">LEARNER STUDIO</div></div><button className="icon-btn sidebar-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
      <div className="sidebar-divider" />
      {navGroups.map(group => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(item => { const Icon = icons[item.icon as keyof typeof icons]; return <NavLink key={item.path} to={item.path} className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}><Icon size={18}/><span>{item.label}</span>{item.label === 'My Learning' && <span className="nav-dot"/>}</NavLink>; })}</div>)}
      <div className="sidebar-bottom"><div className="sidebar-divider"/><NavLink to="/plan" className="nav-item"><Sparkles size={18}/><span>Upgrade plan</span></NavLink><NavLink to="/profile" className="nav-item"><Settings2 size={18}/><span>Settings</span></NavLink><div className="profile-mini"><div className="avatar avatar-small">E</div><div className="profile-mini-copy"><strong>Emma Wilson</strong><span>Explorer · A1–A2</span></div><button className="icon-btn" aria-label="Sign out" onClick={() => navigate('/signin')}><LogOut size={15}/></button></div></div>
    </aside>
    {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    <main className="main-shell"><header className="topbar"><div className="topbar-left"><button className="icon-btn menu-toggle" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={19}/></button><span className="eyebrow">YOUR SPANISH JOURNEY</span><span className="topbar-separator">/</span><span className="topbar-title">{title}</span></div><div className="topbar-actions"><button className="icon-btn search-trigger" aria-label="Search" onClick={() => navigate('/explore')}><Search size={18}/></button><button className="icon-btn notification-trigger" aria-label="Notifications" onClick={() => navigate('/activity')}><Bell size={18}/><i/></button><button className="topbar-avatar" onClick={() => navigate('/profile')} aria-label="Open profile">E</button></div></header><div className="page-content"><Outlet /></div></main>
  </div>;
}
