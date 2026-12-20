'use client';
import { useEffect, useId, useState, type ReactNode } from 'react';
import { ChevronDown, ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
export type Section = {id:string;title:string;body:ReactNode};
export function SectionAccordion({sections}:{sections:Section[]}) {
  const uid=useId();
  const [open,setOpen] = useState<string[]>([]);
  useEffect(()=>{const sync=()=>{const id=window.location.hash.slice(1);if(sections.some(section=>section.id===id)){setOpen(current=>current.includes(id)?current:[...current,id]);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView());}};sync();window.addEventListener('hashchange',sync);return ()=>window.removeEventListener('hashchange',sync);},[sections]);
  return <div className="accordion-set"><div className="accordion-actions"><Button aria-label="Tout ouvrir" onClick={()=>setOpen(sections.map(s=>s.id))}><ChevronsUpDown size={16} aria-hidden="true"/> Tout ouvrir</Button><Button aria-label="Tout fermer" onClick={()=>setOpen([])}><ChevronsDownUp size={16} aria-hidden="true"/> Tout fermer</Button></div>{sections.map(({id,title,body},i)=>{
    const active=open.includes(id);
    return <section className="accordion-item" key={id} id={id}><h2><button id={`${uid}-${id}`} type="button" aria-expanded={active} aria-controls={`${uid}-${id}-panel`} onClick={()=>setOpen(current=>current.includes(id)?current.filter(v=>v!==id):[...current,id])}><span className="accordion-num">{String(i+1).padStart(2,'0')}</span><span>{title}</span><ChevronDown size={19} aria-hidden="true"/></button></h2><div className="accordion-content" id={`${uid}-${id}-panel`} aria-labelledby={`${uid}-${id}`} hidden={!active}>{body}</div></section>;
  })}</div>;
}
