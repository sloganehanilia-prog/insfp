import Link from 'next/link';
export const metadata={title:'Hors connexion',robots:{index:false,follow:false}};
export default function Offline(){return <section className="study-tool"><p className="eyebrow">ÉTAT DE CONNEXION</p><h1>Vous êtes hors ligne</h1><p className="intro">Cette page n’a pas encore été mise en cache. Reconnectez-vous pour consulter une nouvelle leçon ou réessayez une page déjà ouverte en ligne.</p><Link className="soft-link" href="/">Revenir à l’accueil</Link></section>;}
