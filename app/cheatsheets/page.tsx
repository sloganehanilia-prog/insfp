import Link from 'next/link';
import {chapters} from '@/data/chapters';
import PrintButton from '@/components/PrintButton';
const selections=[5,6,8,10,11,14,17,20,22,23,25,26];
export const metadata={title:'Fiches mémo imprimables'};
export default function Cheatsheets(){return <section className="study-tool print-sheets"><p className="eyebrow">RÉVISION / COMMANDES UTILES</p><h1>Fiches mémo imprimables</h1><p className="intro">Extraits des chapitres. Vérifiez le mode et l’image IOS du TP avant de saisir une commande.</p><PrintButton/><div className="practice-grid quiz-grid">{selections.map(number=>{const c=chapters[number-1];return <article key={number} className="study-card"><h2>{c.title}</h2><dl className="address-results">{c.content?.commands.slice(0,5).map(cmd=><div key={cmd.id}><dt><code>{cmd.mode}</code></dt><dd><code>{cmd.command}</code></dd></div>)}</dl><Link className="soft-link" href={`/chapitre/${c.slug}`}>Lire le contexte et les précautions</Link></article>;})}</div></section>;}
