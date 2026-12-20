import Link from 'next/link';
import { ArrowLeft, ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import { notFound } from 'next/navigation';
import { chapters, levels, available } from '@/data/chapters';
import { CodeSample, CommandBlock } from '@/components/CommandBlock';
import { SectionAccordion } from '@/components/SectionAccordion';
import { ChapterProgress } from '@/components/StudyControls';
import { buttonClass } from '@/components/ui/button';
import type { Topology } from '@/data/types';

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return chapters.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const chapter=chapters.find(c=>c.slug===slug);return {title:chapter?.title??'Chapitre introuvable',description:chapter?.content?.lead};}
function List({items}:{items:string[]}){return <ul>{items.map(item=><li key={item}>{item}</li>)}</ul>;}
function Diagram({diagram}:{diagram:Topology}){
  const rows=diagram.nodes;return <figure className="diagram"><div className="diagram-graph" role="img" aria-label={`${diagram.label}. ${rows.map(n=>n.label).join(', puis ')}.`}>{rows.map((node,i)=><div className="diagram-item" key={`${i}-${node.label}`}><div className="diagram-node"><strong>{node.label}</strong>{node.note&&<code>{node.note}</code>}</div>{i<rows.length-1&&<svg viewBox="0 0 24 14" width="24" height="14" aria-hidden="true"><path d="M2 7h19l-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}</div>)}</div><figcaption>{diagram.caption}</figcaption></figure>;
}
export default async function ChapterPage({params}:Props){const {slug}=await params;const chapter=chapters.find(c=>c.slug===slug);if(!chapter)notFound();const {content,title,number,level}=chapter;const group=levels.find(l=>l.level===level)!;const previous=available.filter(c=>c.number<number).at(-1);const next=available.find(c=>c.number>number);return <article className="lesson"><nav className="breadcrumb" aria-label="Fil d’Ariane"><Link href="/">Accueil</Link><ChevronRight size={13} aria-hidden="true"/><Link href="/parcours">Parcours</Link><ChevronRight size={13} aria-hidden="true"/><span aria-current="page">Chapitre {number}</span></nav><header className={`lesson-head tone-${group.id}`}><p className="eyebrow">{group.title.toLocaleUpperCase('fr')} / CHAPITRE {String(number).padStart(2,'0')}</p><h1>{title}</h1>{content ? <><p className="intro">{content.lead}</p><ChapterProgress slug={slug}/>{(number===3||number===18||number===22||number===25)&&<Link className="soft-link" href="/outils">Ouvrir les outils d’adressage <ArrowRight size={16} aria-hidden="true"/></Link>}</>:<p className="intro">Ce chapitre est au programme. Le cours n’est pas encore publié.</p>}</header>
  {content ? <><SectionAccordion sections={[
  {id:'comprendre',title:'Comprendre le principe',body:<>{content.explanation.map(p=><p key={p}>{p}</p>)}</>},
  {id:'schema',title:'Schéma ou topologie',body:<Diagram diagram={content.topology}/>},
  {id:'commandes',title:'Commandes IOS',body:content.commands.length?<>{content.commands.map(entry=><CommandBlock entry={entry} key={entry.id}/>)}</>:<p>Aucune commande IOS n’est nécessaire dans ce chapitre.</p>},
  {id:'exemple',title:'Configuration ou exercice guidé',body:<><p>{content.config.intro}</p>{content.config.code&&<CodeSample code={content.config.code} label="Exercice en laboratoire"/>}</>},
  {id:'verification',title:'Vérification',body:<List items={content.verification}/>},
  {id:'depannage',title:'Erreurs fréquentes et dépannage',body:<List items={content.troubleshooting}/>},
  {id:'bts',title:'À retenir pour le BTS',body:<List items={content.exam}/>},
  ]}/><aside className="refs"><h2>Références du chapitre</h2><ul>{content.references.map(ref=><li key={ref.url}><a href={ref.url}>{ref.name} <ExternalLink size={13} aria-hidden="true"/></a></li>)}</ul><p>Testez les commandes dans Packet Tracer. Les modèles et versions d’IOS ne prennent pas tous en charge les mêmes fonctions.</p></aside></>:<Link className={buttonClass()} href={`/parcours#${group.id}`}><ArrowLeft size={16} aria-hidden="true"/> Revenir au parcours</Link>}
  <nav className="lesson-nav" aria-label="Chapitres disponibles">{previous&&<Link className="soft-link" href={`/chapitre/${previous.slug}`}><ArrowLeft size={16} aria-hidden="true"/> {previous.number}. {previous.title}</Link>}{next&&<Link className="soft-link" href={`/chapitre/${next.slug}`}>{next.number}. {next.title} <ArrowRight size={16} aria-hidden="true"/></Link>}</nav>
</article>;}
