import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {labs} from '@/data/labs';
export const metadata={title:'Travaux pratiques'};
export default function Labs(){return <section className="study-tool"><p className="eyebrow">ATELIERS / PACKET TRACER</p><h1>Travaux pratiques</h1><p className="intro">{labs.length} fiches guidées avec topologie, objectifs, étapes, correction masquée et critères de vérification. Les maquettes Packet Tracer ne sont pas fournies.</p><div className="practice-grid">{labs.map((lab,i)=><Link href={`/labs/${lab.id}`} key={lab.id} className="practice-card"><p className="eyebrow">TP {String(i+1).padStart(2,'0')} · {lab.course.level}</p><h2>{lab.title}</h2><p>{lab.objective}</p><span className="soft-link">Ouvrir le TP <ArrowUpRight size={15} aria-hidden="true"/></span></Link>)}</div></section>;}
