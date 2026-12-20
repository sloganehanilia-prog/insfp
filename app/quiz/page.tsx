import Link from 'next/link';
import {chapters} from '@/data/chapters';
import {questionCount} from '@/data/quiz';
import {buttonClass} from '@/components/ui/button';
export const metadata={title:'Quiz de révision'};
export default function Quizzes(){return <section className="study-tool"><p className="eyebrow">ENTRAÎNEMENT / QUESTIONS</p><h1>Quiz de révision</h1><p className="intro">{questionCount} questions, 10 par chapitre. Plusieurs formats reprennent les notions sous des angles différents. Corrigez chapitre par chapitre ou passez à l’examen blanc.</p><Link className={buttonClass('primary')} href="/examen">Examen blanc BTS</Link><div className="practice-grid quiz-grid">{chapters.map(chapter=><Link className="practice-card" href={`/quiz/${chapter.slug}`} key={chapter.slug}><p className="eyebrow">CHAPITRE {String(chapter.number).padStart(2,'0')}</p><h2>{chapter.title}</h2><p>10 questions · {chapter.level}</p></Link>)}</div></section>;}
