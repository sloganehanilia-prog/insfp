'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {Search,X} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {Result} from '@/lib/search';
export default function SearchDialog(){
 const dialog=useRef<HTMLDialogElement>(null),field=useRef<HTMLInputElement>(null),buttonRef=useRef<HTMLButtonElement>(null);
 const [opened,setOpened]=useState(false),[query,setQuery]=useState(''),[level,setLevel]=useState(''),[device,setDevice]=useState(''),[protocol,setProtocol]=useState(''),[results,setResults]=useState<Result[]>([]),[error,setError]=useState(false);
 function open(){if(dialog.current&&!dialog.current.open){dialog.current.showModal();setOpened(true);field.current?.focus();}}
 function close(){dialog.current?.close();}
 useEffect(()=>{const listen=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.current?.open)close();else open();}};window.addEventListener('keydown',listen);return ()=>window.removeEventListener('keydown',listen);},[]);
 useEffect(()=>{if(!opened)return;let active=true;setError(false);void import('@/lib/search').then(({findStudy})=>{if(active)setResults(findStudy(query,level,device,protocol));}).catch(()=>{if(active){setResults([]);setError(true);}});return ()=>{active=false;};},[opened,query,level,device,protocol]);
 return <><button type="button" className="icon-button search-open" ref={buttonRef} aria-label="Rechercher (Ctrl+K)" onClick={open}><Search size={19} aria-hidden="true"/><span>Rechercher</span><kbd>Ctrl K</kbd></button><dialog className="search-dialog" ref={dialog} aria-labelledby="search-title" onClose={()=>{setOpened(false);buttonRef.current?.focus();}}><header><div><p className="eyebrow">CHAPITRES ET COMMANDES</p><h2 id="search-title">Rechercher</h2></div><Button aria-label="Fermer la recherche" onClick={close}><X size={18} aria-hidden="true"/></Button></header><label>Mot-clé<input className="study-input" ref={field} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ex. OSPF, show vlan, routage" maxLength={120}/></label><div className="search-filters">{[
 ['Niveau',level,setLevel,['débutant','intermédiaire','avancé','pro']],['Équipement',device,setDevice,['Switch','Routeur','Switch L3']],['Protocole',protocol,setProtocol,['ospf','eigrp','rip','bgp','ssh','dhcp','ipv6','vlan','stp','lacp','ntp','ipsec']]
 ].map(([name,value,set,options])=><label key={String(name)}>{String(name)}<select className="study-input" aria-label={String(name)} value={String(value)} onChange={e=>(set as (x:string)=>void)(e.target.value)}><option value="">Tous</option>{(options as string[]).map(o=><option key={o}>{o}</option>)}</select></label>)}</div><div className="search-results" aria-live="polite">{error?<p>Recherche indisponible. Le parcours reste accessible.</p>:results.length?<ul>{results.map((item,i)=><li key={`${item.href}-${item.title}-${i}`}><Link href={item.href} onClick={close}><strong>{item.title}</strong><span>{item.caption}</span></Link></li>)}</ul>:<p>Aucun résultat pour ces filtres.</p>}</div></dialog></>;
}
