import Link from 'next/link';
import {notFound} from 'next/navigation';
import {chapters} from '@/data/chapters';
import {questionsFor} from '@/data/quiz';
import QuizForm from '@/components/QuizForm';
export function generateStaticParams(){return chapters.map(({slug})=>({slug}));}
export default async function Quiz({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const ch=chapters.find(c=>c.slug===slug);if(!ch)notFound();return <section className="lesson"><Link href="/quiz" className="soft-link">← Tous les quiz</Link><p className="eyebrow">QUIZ / CHAPITRE {ch.number}</p><h1>{ch.title}</h1><p className="intro">Répondez sans limite de temps. Relisez le <Link className="soft-link" href={`/chapitre/${slug}`}>chapitre</Link> après la correction.</p><QuizForm id={`quiz-${slug}`} questions={questionsFor(ch.number)} /></section>;}
