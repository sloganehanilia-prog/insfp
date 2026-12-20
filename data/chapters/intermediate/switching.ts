import type { ChapterContent } from '@/data/types';
import { diagram,entries,hw,switchOnly,switching } from './shared';
export const switchLab:ChapterContent={
 lead:'Suivre les adresses MAC et comprendre où part une trame dans un VLAN.',
 explanation:['Le switch apprend l’adresse MAC source quand une trame arrive. Il conserve une association VLAN, MAC et port. Une destination connue est envoyée sur le port appris ; si elle est inconnue, la trame peut être inondée dans le VLAN, sauf sur le port d’entrée.','Le tableau ressemble à un annuaire qui s’actualise au fil des échanges. Les associations dynamiques vieillissent ; un déplacement de poste peut produire un changement de port.'],
 topology:diagram('Apprentissage dans un seul VLAN','Le port appris pour PC B ne dit rien de son adresse IPv4.',['PC A','Fa0/1'],['Switch','VLAN 10'],['PC B','Fa0/2']),
 commands:entries('switch',switchOnly,[
 ['dynamic','show mac address-table dynamic','#','Affiche les entrées MAC dynamiques.','Regardez le port et le VLAN avant de déduire où se trouve le poste.'],
 ['filter','show mac address-table vlan 10','#','Restreint la table au VLAN 10.','Le même port peut transporter plusieurs VLAN si le port est un trunk.',{syntax:'show mac address-table vlan vlan-id'}],
 ['clear','clear mac address-table dynamic','#','Efface les entrées dynamiques pour les réapprendre.','À faire seulement en TP : les premières trames vers des destinations inconnues peuvent être inondées.',{warnings:['Ne lancez pas cette commande sans procédure sur un switch en service.']}],
 ['status','show interfaces status','#','Affiche une vue compacte des ports.','Croisez état, VLAN, duplex et vitesse pour un premier diagnostic.'],
 ['port','show interfaces FastEthernet0/1','#','Affiche l’état et les compteurs d’un port.','FastEthernet0/1 désigne un port de modèle courant dans Packet Tracer.',{versionNote:'Consultez show interfaces status pour les noms réels de ports sur votre modèle.'}],
 ['range','interface range FastEthernet0/1 - 2','(config)#','Sélectionne une plage de ports.','Les changements suivants s’appliquent à tous les ports sélectionnés.',{warnings:['Vérifiez la plage avant tout changement.']}],
 ['speed','speed auto','(config-if)#','Laisse négocier la vitesse.','Réglez les deux côtés de façon cohérente et vérifiez ce qui a réellement été négocié.',{versionNote:'Les choix disponibles dépendent du port et du média.'}],
 ['duplex','duplex auto','(config-if)#','Laisse négocier le duplex.','Un mauvais appariement peut dégrader le lien et augmenter les erreurs.',{versionNote:'Ce réglage n’est pas proposé sur toutes les interfaces.'}],
 ]),config:{intro:'Utilisez deux PC d’un même VLAN et échangez quelques paquets. Notez la table avant l’essai puis après.',code:'show interfaces status\nshow mac address-table dynamic\nshow mac address-table vlan 10'},
 verification:['Après un ping local, attendez les entrées des ports qui ont réellement émis.','Comparez le même port dans show interfaces status et dans la table MAC.'],
 troubleshooting:['MAC absente : vérifiez que le poste émet, puis le port et son VLAN.','Des erreurs ou un débit faible peuvent signaler un désaccord de vitesse/duplex, mais vérifiez aussi le câble et les compteurs.'],
 exam:['On apprend sur la source ; on décide du transfert à partir de la destination.','L’inondation reste dans le VLAN. Une entrée MAC n’est pas une entrée ARP.'],references:[hw,switching],
};
