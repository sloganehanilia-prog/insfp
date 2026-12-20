import type { ChapterContent } from '@/data/types';
import { diagram,entries,switchOnly,trunks,switching } from './shared';
export const vlan:ChapterContent={
 lead:'Séparer deux groupes de postes sur un même switch en créant des VLAN d’accès.',
 explanation:['Un VLAN forme un domaine de diffusion logique. Deux postes d’un même switch mais de VLAN différents n’échangent pas directement leurs trames. Un routeur ou un switch L3 peut relier leurs réseaux IP.','Pensez à des salles sur le même étage : le câble arrive au même équipement, mais le port classe la trame dans une salle. On distingue notamment les VLAN de données, voix, gestion et le VLAN natif d’un trunk.'],
 topology:diagram('Ports d’accès sur un switch','Le lien vers chacun des PC transporte les trames du VLAN affecté au port.',['PC A','VLAN 10'],['Switch','Fa0/1 et Fa0/2'],['PC B','VLAN 20']),
 commands:entries('vlan',switchOnly,[
 ['create','vlan 10','(config)#','Crée ou ouvre le VLAN 10.','Le prompt devient (config-vlan)#.',{syntax:'vlan vlan-id',undo:'no vlan 10',verify:'show vlan id 10'}],
 ['name','name ETUDIANTS','(config-vlan)#','Attribue un nom au VLAN.','Ce libellé ne remplace pas l’identifiant 802.1Q.',{syntax:'name libellé'}],
 ['mode','switchport mode access','(config-if)#','Force le port en accès.','Utilisez-le sur un port de poste, et pas sur la liaison qui doit transporter plusieurs VLAN.'],
 ['assign','switchport access vlan 10','(config-if)#','Affecte le port au VLAN 10.','Vérifiez que le VLAN existe et est actif avant le test.',{syntax:'switchport access vlan vlan-id'}],
 ['voice','switchport voice vlan 30','(config-if)#','Annonce le VLAN voix sur un port compatible.','Concerne un port d’accès raccordé à un téléphone compatible et correctement configuré.',{versionNote:'Les possibilités dépendent du modèle et du téléphone ; vérifiez le guide de la plateforme.'}],
 ['brief','show vlan brief','#','Résume les VLAN et ports d’accès.','Pour voir les trunk et leurs VLAN, utilisez show interfaces trunk.'],
 ['id','show vlan id 10','#','Affiche le détail du VLAN 10.','Contrôlez le nom, l’état et l’appartenance.',{syntax:'show vlan id vlan-id'}],
 ]),config:{intro:'Sur un switch de TP, adaptez Fa0/1 à votre équipement. Répétez pour le VLAN 20 et le second port.',code:'configure terminal\nvlan 10\n name ETUDIANTS\nexit\ninterface FastEthernet0/1\n switchport mode access\n switchport access vlan 10\nend\nshow vlan brief'},
 verification:['Les ports membres doivent apparaître dans les bons VLAN.','Testez d’abord deux postes d’un même VLAN, puis vérifiez que les VLAN distincts nécessitent le routage.'],
 troubleshooting:['VLAN abonné mais absent : créez le VLAN dans la base locale ou vérifiez la politique VTP.','Port absent de la liste d’accès : regardez son mode avec show interfaces switchport.'],
 exam:['Le numéro de VLAN n’impose pas un sous-réseau prédéfini.','Segmenter la couche 2 et router entre sous-réseaux sont deux étapes distinctes.'],references:[trunks,switching],
};
