'use client';
import { useState } from 'react';
import Link from 'next/link';
import SearchDialog from '@/components/SearchDialog';
import { usePathname } from 'next/navigation';
import { BookOpen, Calculator, ClipboardList, FlaskConical, House, ListChecks, Map, Menu, Moon, Network, PanelLeftClose, Sun, Terminal, X } from 'lucide-react';

const links = [{ href: '/', label: 'Accueil', Icon: House }, { href: '/parcours', label: 'Parcours', Icon: Map }, { href: '/simulateur', label: 'Simulateur', Icon: Terminal }, {href:'/labs',label:'Travaux pratiques',Icon:FlaskConical},{href:'/quiz',label:'Quiz et examen',Icon:ListChecks},{href:'/outils',label:'Outils d’adressage',Icon:Calculator},{href:'/revision',label:'Révision',Icon:ClipboardList}];
export default function Shell({children}: {children: React.ReactNode}) {
  const path = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = theme;
    try { localStorage.setItem('insfp.theme', theme); } catch { /* Session-only fallback. */ }
  }
  return <div className={`shell ${collapsed ? 'shell-collapsed' : ''}`}>
    <aside className="side" aria-label="Navigation latérale">
      <Link className="brand" href="/" aria-label="INSFP Réseaux, accueil"><span className="brand-icon"><Network size={21} aria-hidden="true"/></span><span className="side-text"><strong>INSFP<span className="brand-dot">.</span></strong><span>RÉSEAUX & CISCO</span></span></Link>
      <p className="side-caption side-text">ESPACE D'ÉTUDE</p>
      <nav aria-label="Navigation principale">{links.map(({href,label,Icon}) => { const active = path===href || (href!=='/' && path.startsWith(href+'/')) || (href==='/parcours' && path.startsWith('/chapitre/')) || (href==='/quiz' && path==='/examen'); return <Link key={href} className="nav-item" href={href} aria-label={label} aria-current={active ? 'page' : undefined}><Icon size={19} aria-hidden="true"/><span className="side-text">{label}</span></Link>; })}</nav>
      <div className="side-bottom"><p className="side-text"><BookOpen size={17} aria-hidden="true"/> Session 2026/2027</p><button className="icon-button fold" type="button" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Déplier le menu latéral' : 'Réduire le menu latéral'} aria-expanded={!collapsed}><PanelLeftClose size={19} aria-hidden="true"/></button></div>
    </aside>
    <div className="workarea">
      <header className="topbar">
        <span className="top-label"><span aria-hidden="true" className="pulse-dot"/> Plateforme de révision BTS</span>
        <Link className="brand mobile-brand" href="/" onClick={() => setMobile(false)}><span className="brand-icon"><Network size={19} aria-hidden="true"/></span><strong>INSFP<span className="brand-dot">.</span></strong></Link>
        <div className="top-controls"><SearchDialog/><button className="icon-button" type="button" aria-label="Changer le thème clair ou sombre" onClick={toggleTheme}><Sun className="sun-icon" size={20} aria-hidden="true"/><Moon className="moon-icon" size={19} aria-hidden="true"/></button>
        <button className="icon-button menu-toggle" type="button" aria-expanded={mobile} aria-controls="mobile-nav" aria-label={mobile ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMobile(!mobile)}>{mobile ? <X size={20} aria-hidden="true"/> : <Menu size={20} aria-hidden="true"/>}</button></div>
      </header>
      <nav id="mobile-nav" className="mobile-nav" hidden={!mobile} aria-label="Navigation mobile" onKeyDown={(event) => { if (event.key === 'Escape') { setMobile(false); document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus(); } }}>{links.map(({href,label,Icon}) => <Link onClick={() => setMobile(false)} key={href} className="nav-item" href={href} aria-current={path===href ? 'page' : undefined}><Icon size={19} aria-hidden="true"/>{label}</Link>)}</nav>
      {children}
    </div>
  </div>;
}
