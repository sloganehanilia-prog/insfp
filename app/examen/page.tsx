import QuizForm from '@/components/QuizForm';
import {examQuestions} from '@/data/quiz';
export const metadata={title:'Examen blanc BTS'};
export default function Exam(){const questions=examQuestions();return <section className="lesson"><p className="eyebrow">ENTRAÎNEMENT / EXAMEN</p><h1>Examen blanc BTS</h1><p className="intro">{questions.length} questions des quatre niveaux, 20 minutes. Entraînement non officiel. Le chronomètre continue si vous rechargez la page ; le résultat se corrige à l’échéance.</p><QuizForm id="examen-bts" questions={questions} minutes={20}/></section>;}
