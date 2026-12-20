import { concepts } from './quiz-facts';
import { chapters } from './chapters';
export type Question={id:string;kind:'qcm'|'vrai-faux'|'associer'|'commande';prompt:string;options:string[];answer:string;correction:string};
export function questionsFor(chapter:number):Question[]{return (concepts[chapter]??[]).flatMap(([text,correct,other],i)=>{
 const affirmative=(chapter+i)%2===0;
 const first:Question={id:`${chapter}-${i}-q`,kind:'qcm',prompt:text,options:affirmative?[correct,other]:[other,correct],answer:correct,correction:`Réponse attendue : ${correct}.`};
 let follow:Question={id:`${chapter}-${i}-tf`,kind:'vrai-faux',prompt:`Réponse proposée à « ${text} » : ${affirmative?other:correct}. Cette réponse est-elle correcte ?`,options:['Vrai','Faux'],answer:affirmative?'Faux':'Vrai',correction:`La réponse est : ${correct}.`};
 const entries=chapters[chapter-1].content?.commands ?? [];
 const usable=entries.filter(entry=>/^show [a-z-]+/.test(entry.command)&&!entry.command.includes('|'));
 if(i===1&&usable.length>=2){const entry=usable[0],alternate=usable[1];follow={id:`${chapter}-${i}-tf`,kind:'associer',prompt:`Associez la commande à son rôle : ${entry.description}`,options:affirmative?[entry.command,alternate.command]:[alternate.command,entry.command],answer:entry.command,correction:entry.details};}
 if(i===3&&usable.length>=1){const entry=usable.at(-1)!;const parts=entry.command.split(' ');const answer=parts.pop()!;follow={id:`${chapter}-${i}-tf`,kind:'commande',prompt:`Complétez le dernier mot : ${parts.join(' ')} ___`,options:[],answer,correction:`${entry.command}. ${entry.details}`};}
 return [first,follow];
 }).sort((a,b)=>Number(a.kind!=='qcm')-Number(b.kind!=='qcm'));
}
export function examQuestions(){return chapters.map(ch=>questionsFor(ch.number)[(ch.number*3)%10]).filter(Boolean).filter((_,i)=>i%2===0);}
export const questionCount=chapters.reduce((n,ch)=>n+questionsFor(ch.number).length,0);
