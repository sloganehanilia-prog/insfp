import Link from 'next/link';
const branches=[
 ['Pas de ping','Le voisin du même LAN répond-il ?','Non : vérifiez câble, ports, masque et VLAN ; contrôlez ensuite ARP.','Oui : vérifiez la passerelle et le chemin de retour du réseau distant.','connectivite'],
 ['Postes VLAN isolés','Les postes sont-ils censés appartenir au même VLAN ?','Oui : vérifiez les ports d’accès et l’existence du VLAN.','Non : vérifiez passerelles, routage et filtrage inter-VLAN.','vlan'],
 ['Un VLAN ne traverse pas le trunk','Le trunk est-il opérationnel des deux côtés ?','Non : contrôlez port physique, mode et éventuelle négociation.','Oui : vérifiez VLAN autorisés, VLAN natif et état STP du VLAN.','trunk'],
 ['Voisin OSPF absent','Les IP voisines sur la liaison se joignent-elles ?','Non : contrôlez interfaces, câblage, adresses et masque.','Oui : comparez aire, minuteries, passivité, type de lien et Router ID.','ospf'],
 ['Pas de bail DHCP','Serveur et client partagent-ils un VLAN ?','Oui : contrôler pool, exclusions, interface et serveur.','Non : vérifier le relais côté clients, le chemin vers le serveur et le pool client.','dhcp'],
 ['Trafic NAT absent','Une traduction apparaît-elle pendant le test de TP ?','Non : vérifier ACL de sélection, rôles des interfaces et trafic.','Oui : contrôler ensuite le chemin de retour et l’état du flux.','nat-pat'],
];
export const metadata={title:'Dépannage'};
export default function Diagnostics(){return <section className="study-tool"><p className="eyebrow">RÉVISION / DIAGNOSTIC</p><h1>Dépannage</h1><p className="intro">Choisissez un symptôme puis le résultat de votre premier contrôle. Vérifiez une hypothèse à la fois, en laboratoire.</p><div className="practice-grid">{branches.map(([title,q,a,b,slug])=><article key={title} className="study-card"><h2>{title}</h2><p>{q}</p>{[a,b].map(branch=><details key={branch}><summary>{branch.split(':')[0]}</summary><p>{branch.substring(branch.indexOf(':')+1).trim()}</p></details>)}<Link className="soft-link" href={`/chapitre/${slug}`}>Lire le chapitre associé</Link></article>)}</div></section>;}
