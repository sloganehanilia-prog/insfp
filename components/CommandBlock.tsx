'use client';
import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import type { CiscoCommand } from '@/data/types';
import { Button } from '@/components/ui/button';
const modeLabels: Record<string,string> = { '>':'EXEC utilisateur', '#':'EXEC privilégié', '(config)#':'Configuration globale', '(config-if)#':'Configuration interface', '(config-line)#':'Configuration ligne', '(config-router)#':'Configuration routage' };

export function CodeSample({code, label='Exemple'}:{code:string;label?:string}) {
  const [status,setStatus] = useState<'idle'|'copied'|'error'>('idle');
  async function copy() {
    try { await navigator.clipboard.writeText(code); setStatus('copied'); }
    catch { setStatus('error'); }
  }
  return <div className="code-sample"><div className="code-head"><span><Terminal size={15} aria-hidden="true"/> {label}</span><Button onClick={copy} variant="plain" aria-label={`Copier (${label}) : ${code.split('\n')[0]}`}>{status==='copied'?<Check size={15} aria-hidden="true"/>:<Copy size={15} aria-hidden="true"/>}{status==='copied'?'Copié':'Copier'}</Button></div><pre><code>{code}</code></pre><span role="status" className={status==='error'?'copy-warning':'sr-only'}>{status==='copied'?'Commande copiée.':status==='error'?'Copie indisponible. Sélectionnez le texte de la commande.':''}</span></div>;
}
export function CommandBlock({entry}:{entry:CiscoCommand}) {
  return <article className="command-card"><div className="command-meta"><span className="chip mode" data-mode={entry.mode}>{modeLabels[entry.mode] ?? entry.mode} <code>{entry.mode}</code></span><span className="chip">{entry.device.join(' · ')}</span><span className="chip">{entry.level}</span></div><CodeSample code={entry.command} label="Commande IOS"/><p><strong>{entry.description}</strong> {entry.details}</p><p>Syntaxe : <code>{entry.syntax}</code></p>{entry.parameters?.length ? <dl className="parameters">{entry.parameters.map(({ name, meaning }) => <div key={name}><dt><code>{name}</code></dt><dd>{meaning}</dd></div>)}</dl> : null}<CodeSample code={entry.example}/>{entry.output && <><h4>Sortie attendue</h4><pre className="output"><code>{entry.output}</code></pre></>}{entry.undo && <p>Annuler : <code>{entry.undo}</code></p>}{entry.verify && <p>Vérifier : <code>{entry.verify}</code></p>}{entry.warnings?.map((text) => <p className="callout warning" key={text}>{text}</p>)}{entry.versionNote && <p className="callout">{entry.versionNote}</p>}</article>;
}
