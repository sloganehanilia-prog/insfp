'use client';
import {useEffect,useRef,useState} from 'react';
import {CircleCheck,Clock3} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {Question} from '@/data/quiz';
type Answers=Record<string,string>;
type Attempt={started:number;answers:Answers;submitted:boolean};
type Result={started:number;score:number;total:number};
const label={qcm:'QCM','vrai-faux':'Vrai / Faux',associer:'Associer',commande:'Compléter la commande'};
const normalized=(s:string)=>s.trim().replace(/\s+/g,' ').toLocaleLowerCase('fr');
const scoreIt=(questions:Question[],answers:Answers)=>questions.reduce((a,q)=>a+Number(normalized(answers[q.id]??'')===normalized(q.answer)),0);
function loadAttempt(key:string):Attempt|null{try{const a=JSON.parse(localStorage.getItem(key)??'null');if(!a||!Number.isFinite(a.started)||typeof a.submitted!=='boolean'||!a.answers||typeof a.answers!=='object')return null;const answers=Object.fromEntries(Object.entries(a.answers).filter(([,value])=>typeof value==='string'));return {started:a.started,submitted:a.submitted,answers} as Attempt;}catch{return null;}}
function history(key:string):Result[]{try{const values:unknown=JSON.parse(localStorage.getItem(key)??'[]');return Array.isArray(values)?values.filter((item):item is Result=>item&&Number.isFinite(item.started)&&Number.isFinite(item.score)&&Number.isFinite(item.total)):[];}catch{return [];}}
export default function QuizForm({id,questions,minutes}:{id:string;questions:Question[];minutes?:number}){
 const scoreBox=useRef<HTMLDivElement>(null);
 const stateKey=`insfp.quiz.${id}.v1`,historyKey=`${stateKey}.history`;
 const [attempt,setAttempt]=useState<Attempt|null>(null),[results,setResults]=useState<Result[]>([]),[clock,setClock]=useState(0),[ready,setReady]=useState(false);
 useEffect(()=>{const time=Date.now();setClock(time);setAttempt(loadAttempt(stateKey)??(minutes?null:{started:time,answers:{},submitted:false}));setResults(history(historyKey));setReady(true);},[historyKey,minutes,stateKey]);
 const remaining=minutes&&attempt?Math.max(0,Math.ceil((attempt.started+minutes*60_000-clock)/1000)):undefined;
 useEffect(()=>{if(!minutes||!attempt||attempt.submitted)return;const tick=setInterval(()=>setClock(Date.now()),500);return ()=>clearInterval(tick);},[attempt,minutes]);
 useEffect(()=>{if(!ready)return;try{if(attempt)localStorage.setItem(stateKey,JSON.stringify(attempt));}catch{/* No storage permitted. */}},[attempt,ready,stateKey]);
 useEffect(()=>{if(remaining===0&&!attempt?.submitted)setAttempt(current=>current?{...current,submitted:true}:current);},[attempt?.submitted,remaining]);
 useEffect(()=>{if(attempt?.submitted)scoreBox.current?.focus();},[attempt?.submitted]);
 useEffect(()=>{if(!attempt?.submitted)return;const entry={started:attempt.started,score:scoreIt(questions,attempt.answers),total:questions.length};setResults(prev=>prev.some(r=>r.started===entry.started)?prev:[entry,...prev].slice(0,10));},[attempt,questions]);
 useEffect(()=>{if(!ready)return;try{localStorage.setItem(historyKey,JSON.stringify(results));}catch{/* No storage permitted. */}},[results,ready,historyKey]);
 function submit(){setAttempt(current=>current&&!current.submitted?{...current,submitted:true}:current);}
 function change(question:string,value:string){setAttempt(current=>current&&!current.submitted&&(!minutes||Date.now()-current.started<minutes*60_000)?{...current,answers:{...current.answers,[question]:value}}:current);}
 function restart(){const time=Date.now();setClock(time);setAttempt({started:time,answers:{},submitted:false});}
 if(!ready)return <p role="status">Chargement du questionnaire…</p>;
 return <div className="quiz-flow">{minutes&&remaining!==undefined&&!attempt?.submitted&&<div className="exam-clock"><Clock3 size={18} aria-hidden="true"/><span>Temps restant</span><strong role="timer">{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</strong></div>}{!attempt?<Button variant="primary" onClick={restart}>Commencer l’examen</Button>:<>
 {attempt.submitted&&<div className="callout score" role="status" tabIndex={-1} ref={scoreBox}><CircleCheck size={19} aria-hidden="true"/><strong>Score : {scoreIt(questions,attempt.answers)} / {questions.length}</strong><Button onClick={restart}>Recommencer</Button></div>}
 {questions.map((q,i)=><fieldset key={q.id} className="study-card quiz-question"><legend><span>{String(i+1).padStart(2,'0')} / {label[q.kind]}</span></legend><p className="quiz-prompt" id={`${id}-prompt-${q.id}`}>{q.prompt}</p>{q.options.length?q.options.map(option=><label className="quiz-choice" key={option}><input type="radio" name={q.id} value={option} checked={attempt.answers[q.id]===option} disabled={attempt.submitted} onChange={()=>change(q.id,option)}/>{option}</label>):<input type="text" className="study-input" maxLength={80} autoCapitalize="off" autoComplete="off" spellCheck={false} aria-labelledby={`${id}-prompt-${q.id}`} value={attempt.answers[q.id]??''} disabled={attempt.submitted} onChange={e=>change(q.id,e.target.value)}/>} {attempt.submitted&&<p className="callout"><strong>{!attempt.answers[q.id]?'Non répondu.':normalized(attempt.answers[q.id])===normalized(q.answer)?'Correct.':'Incorrect.'}</strong> {q.correction}</p>}</fieldset>)}
 {!attempt.submitted&&<Button variant="primary" onClick={submit}>{minutes?'Terminer et corriger':'Corriger le quiz'}</Button>}
 </>}{results.length>0&&<section className="study-card quiz-history"><h2>Historique sur cet appareil</h2><ul>{results.map(r=><li key={r.started}>{new Intl.DateTimeFormat('fr',{dateStyle:'short',timeStyle:'short'}).format(r.started)} : {r.score} / {r.total}</li>)}</ul></section>}</div>;
}
