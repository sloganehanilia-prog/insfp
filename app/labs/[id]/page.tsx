import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft} from 'lucide-react';
import {labs} from '@/data/labs';
import {CodeSample} from '@/components/CommandBlock';
export function generateStaticParams(){return labs.map(({id})=>({id}));}
type Props={params:Promise<{id:string}>};
export async function generateMetadata({params}:Props){const {id}=await params;return {title:labs.find(l=>l.id===id)?.title??'TP introuvable'};}
export default async function Lab({params}:Props){const {id}=await params;const lab=labs.find(l=>l.id===id);if(!lab)notFound();const {content}=lab;return <article className="lesson"><Link className="soft-link" href="/labs"><ArrowLeft size={16} aria-hidden="true"/> Travaux pratiques</Link><header className="lesson-head tone-intermediaire"><p className="eyebrow">ATELIER / {lab.id.toUpperCase()}</p><h1>{lab.title}</h1><p className="intro">{lab.objective}</p><Link className="soft-link" href={`/chapitre/${lab.course.slug}`}>Lire le cours associé</Link></header><div className="study-card"><h2>Topologie</h2><ul className="topology-list">{content.topology.nodes.map((n,i)=><li key={i}><strong>{n.label}</strong> {n.note&&<code>{n.note}</code>}</li>)}</ul><p>{content.topology.caption}</p><h2>Étapes</h2><ol>{lab.steps.map(s=><li key={s}>{s}</li>)}</ol><h2>Vérification</h2><p>Notez la mesure obtenue et le test employé, puis ouvrez la correction pour comparer.</p><details><summary>Voir la solution</summary><p><strong>{lab.answer}</strong></p><p>{content.config.intro}</p><ul>{content.verification.map(item=><li key={item}>{item}</li>)}</ul>{content.config.code&&<CodeSample code={content.config.code} label="Exemple de solution"/>}</details></div></article>;}
