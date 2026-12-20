import Link from 'next/link';
import NetworkLab from '@/components/NetworkLab';
export const metadata={title:'Maquette réseau interactive'};
export default function TopologyLab(){return <section className="study-tool"><Link href="/simulateur" className="soft-link">← Terminal seul</Link><p className="eyebrow">ATELIER / MAQUETTE RÉSEAU</p><h1>Maquette réseau interactive</h1><p className="intro">Sélectionnez un PC, un switch ou le routeur sur le schéma. Modifiez les réglages, coupez un lien de la maquette et testez ce qui répond au ping.</p><NetworkLab/></section>;}
