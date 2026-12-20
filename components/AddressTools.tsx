'use client';
import {useState,type FormEvent,type ReactNode} from 'react';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {compressIPv6,convertNumber,formatIPv4,ipv4Block,networkOf,parseIPv4,parseNetwork,vlsm} from '@/lib/ip';
const items=[['ipv4','Sous-réseaux IPv4'],['vlsm','VLSM'],['wildcard','Wildcard ACL'],['base','Convertisseur'],['ipv6','Abréviation IPv6']] as const;
type Key=typeof items[number][0];
const ip=formatIPv4;
function Rows({rows}:{rows:[string,string][]}){return <dl className="address-results">{rows.map(([name,value])=><div key={name}><dt>{name}</dt><dd><code>{value}</code></dd></div>)}</dl>;}
function Input({label,name,example}:{label:string;name:string;example:string}){return <label>{label}<input className="study-input" name={name} defaultValue={example} autoCapitalize="off" autoComplete="off" spellCheck={false} maxLength={280}/></label>;}
export default function AddressTools(){const [tool,setTool]=useState<Key>('ipv4'),[result,setResult]=useState<ReactNode>(null),[error,setError]=useState('');
 function calculate(event:FormEvent<HTMLFormElement>){event.preventDefault();const form=new FormData(event.currentTarget);const get=(name:string)=>String(form.get(name)??'');setError('');setResult(null);
 try{
   if(tool==='ipv4'){const {ip:address,prefix}=parseNetwork(get('main')),block=ipv4Block(address,prefix);setResult(<><Rows rows={[
   ['Réseau',`${ip(block.network)}/${prefix}`],['Masque',ip(block.mask)],['Wildcard',ip(block.wildcard)],['Diffusion',prefix<31?ip(block.last):'Non applicable'],['Hôtes',`${ip(block.firstHost)} à ${ip(block.lastHost)}`],['Nombre d’hôtes',new Intl.NumberFormat('fr').format(block.hosts)]]}/>{prefix>=31&&<p>{prefix===31?'Deux extrémités sur une liaison point à point (RFC 3021).':'Un seul hôte /32.'}</p>}</>);}
   if(tool==='vlsm'){const plan=vlsm(get('main'),get('hosts'));setResult(<><p>Bloc parent {ip(plan.parent.network)}/{plan.prefix} · {new Intl.NumberFormat('fr').format(plan.unused)} adresses restantes.</p><div className="address-slices">{plan.allocations.map(row=><section key={row.index}><h3>Besoin {row.index} : {row.requested} hôtes</h3><Rows rows={[[ 'Réseau',`${ip(row.network)}/${row.prefix}`],['Hôtes',`${ip(row.firstHost)} à ${ip(row.lastHost)}`],['Diffusion',ip(row.last)]]}/></section>)}</div></>);}
   if(tool==='wildcard'){const origin=parseIPv4(get('main')),wildcard=parseIPv4(get('wildcard')),mask=(~wildcard)>>>0,matched=networkOf(origin,mask);const target=get('compare').trim();const rows:[string,string][]=[['Adresse de référence',ip(origin)],['Wildcard',ip(wildcard)],['Bits à comparer',ip(mask)],['Base normalisée',ip(matched)]];if(target)rows.push(['Adresse à vérifier',networkOf(parseIPv4(target),mask)===matched?'Correspond':'Ne correspond pas']);setResult(<><Rows rows={rows}/><p>0 : bit comparé ; 1 : bit ignoré. Ce calcul ne décide pas de l’ordre d’application d’une ACL.</p></>);}
   if(tool==='base'){const value=convertNumber(get('main'),Number(get('base')));setResult(<Rows rows={[[ 'Binaire',value.binary],['Décimal',value.decimal],['Hexadécimal',value.hex]]}/>);}
   if(tool==='ipv6'){const value=compressIPv6(get('main'));setResult(<Rows rows={[[ 'Abrégée',value.compressed],['Développée',value.expanded]]}/>);}
 }catch(error){setError(error instanceof Error?error.message:'Valeur invalide.');}}
 return <><nav className="level-jumps" aria-label="Choisir un calculateur">{items.map(([key,label])=><Button key={key} variant={tool===key?'primary':'outline'} aria-pressed={tool===key} onClick={()=>{setTool(key);setError('');setResult(null);}}>{label}</Button>)}</nav><div className="address-layout" key={tool}><form className="study-card host-fields" onSubmit={calculate}><h2>{items.find(([key])=>key===tool)?.[1]}</h2>
 {tool==='ipv4'&&<Input label="IPv4 et préfixe ou masque" name="main" example="192.0.2.70/26"/>}
 {tool==='vlsm'&&<><Input label="Réseau parent et préfixe" name="main" example="192.0.2.0/24"/><Input label="Hôtes requis, séparés par des virgules" name="hosts" example="60, 28, 12, 2"/><p>Allocation du plus grand au plus petit. Un bloc classique /30 est le minimum choisi pour ce TP.</p></>}
 {tool==='wildcard'&&<><Input label="IPv4 de référence" name="main" example="192.0.2.0"/><Input label="Masque wildcard" name="wildcard" example="0.0.0.63"/><Input label="IPv4 à tester (facultatif)" name="compare" example="192.0.2.10"/></>}
 {tool==='base'&&<><label>Base de départ<select defaultValue="10" name="base" className="study-input"><option value="10">Décimale (10)</option><option value="2">Binaire (2)</option><option value="16">Hexadécimale (16)</option></select></label><Input label="Valeur" name="main" example="192"/></>}
 {tool==='ipv6'&&<Input label="Adresse IPv6 seule" name="main" example="2001:0db8:0000:0000:0000:0000:0002:0001"/>}
 <Button type="submit" variant="primary">Calculer</Button>{error&&<p className="callout warning" role="alert">{error}</p>}</form><section className="study-card" aria-live="polite"><h2>Résultat</h2>{result??<p>Le résultat s’affichera ici après calcul.</p>}{tool==='ipv4'&&<Link className="soft-link" href="/chapitre/ipv4-sous-reseaux">Relire le chapitre IPv4</Link>}</section></div></>;
}
