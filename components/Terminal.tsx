'use client';
import {useEffect,useRef,useState,type FormEvent,type KeyboardEvent} from 'react';
import {CircleHelp,RotateCcw,Terminal as Icon} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {complete,help,initial,prompt,run} from '@/lib/ios-simulator';
const guide=['enable','configure terminal','hostname SW-BTS','vlan 10','name ETUDIANTS','exit','interface vlan 10','ip address 192.0.2.1 255.255.255.0','no shutdown','end','show ip interface brief','write memory'];
export default function Terminal(){
 const [machine,setMachine]=useState(initial),[input,setInput]=useState(''),[records,setRecords]=useState<{id:number;cmd:string;result:string}[]>([]),[history,setHistory]=useState<string[]>([]),[index,setIndex]=useState(0),[draft,setDraft]=useState('');
 const field=useRef<HTMLInputElement>(null),panel=useRef<HTMLDivElement>(null),lineId=useRef(0);
 useEffect(()=>{if(panel.current)panel.current.scrollTop=panel.current.scrollHeight;},[records]);
 function log(cmd:string,result:string){const id=++lineId.current;setRecords(prev=>[...prev.slice(-79),{id,cmd,result}]);}
 function submit(event:FormEvent){event.preventDefault();const command=input.trim();if(!command)return;const result=run(machine,command);log(`${prompt(machine)} ${command}`,result.output);setMachine(result.state);const next=[...history.slice(-79),command];setHistory(next);setIndex(next.length);setDraft('');setInput('');field.current?.focus();}
 function showHelp(){const options=help(machine,input);log(`${prompt(machine)} ${input}?`,options.length?options.join('\n'):'% Unrecognized command');field.current?.focus();}
 function keyboard(event:KeyboardEvent<HTMLInputElement>){
   if(event.key==='?'&&!event.altKey&&!event.ctrlKey){event.preventDefault();showHelp();}
   if(event.key==='Tab'&&!event.shiftKey){const value=complete(machine,input);if(value!==input){event.preventDefault();setInput(value);}}
   if(event.key==='ArrowUp'&&history.length){event.preventDefault();if(index===history.length)setDraft(input);const next=Math.max(0,index-1);setIndex(next);setInput(history[next]);}
   if(event.key==='ArrowDown'&&index<history.length){event.preventDefault();const next=Math.min(history.length,index+1);setIndex(next);setInput(next===history.length?draft:history[next]);}
 }
 function reset(){setMachine(initial());setRecords([]);setInput('');setHistory([]);setIndex(0);setDraft('');field.current?.focus();}
 return <div className="sim-layout"><div className="sim-terminal"><header><span><Icon size={17} aria-hidden="true"/> Console locale</span><span className="terminal-live"><i className="pulse-dot"/> SIMULATION</span></header><div ref={panel} className="sim-log" role="log" aria-live="polite" aria-label="Sortie du terminal" tabIndex={0}><p className="sim-placeholder">Tapez <code>enable</code> pour commencer.</p>{records.map(line=><div key={line.id}><p className="sim-cmd">{line.cmd}</p>{line.result&&<pre>{line.result}</pre>}</div>)}</div><form onSubmit={submit} className="sim-form"><label htmlFor="ios-command">{prompt(machine)}</label><input ref={field} id="ios-command" aria-label="Commande IOS" aria-describedby="sim-help" spellCheck={false} autoComplete="off" autoCapitalize="off" enterKeyHint="go" maxLength={140} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={keyboard}/><button type="submit">Exécuter</button></form><div className="sim-controls"><Button onClick={showHelp}><CircleHelp size={15} aria-hidden="true"/> Aide ?</Button><Button onClick={reset}><RotateCcw size={15} aria-hidden="true"/> Réinitialiser</Button></div></div><aside className="sim-guide"><h2>Premier exercice</h2><p>Créez une interface VLAN de gestion et vérifiez la configuration.</p><ol>{guide.map(item=><li key={item}><button type="button" onClick={()=>{setInput(item);field.current?.focus();}} title="Insérer, sans exécuter"><code>{item}</code></button></li>)}</ol><p id="sim-help"><kbd>Tab</kbd> complète une commande unique. <kbd>↑</kbd> / <kbd>↓</kbd> parcourent l’historique. <kbd>?</kbd> affiche l’aide.</p><p>Ports, état des liens et sauvegarde sont simulés. À la fermeture ou à la réinitialisation, la session est effacée. Reproduisez les essais réels dans Packet Tracer.</p></aside></div>;
}
