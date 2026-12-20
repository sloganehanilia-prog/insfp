import Link from 'next/link';
import {buttonClass} from '@/components/ui/button';
import Terminal from '@/components/Terminal';
export const metadata={title:'Simulateur IOS'};
export default function Simulator(){return <section className="study-tool"><p className="eyebrow">ATELIER / TERMINAL</p><h1>Simulateur IOS</h1><p className="intro">Essayez des commandes sur un switch L3 fictif. Tout reste dans cette page : aucune connexion ni exécution sur du matériel.</p><p className="topology-cta"><Link className={buttonClass('primary')} href="/simulateur/topologie">Ouvrir la maquette avec routeur, switches et PC</Link></p><Terminal/></section>;}
