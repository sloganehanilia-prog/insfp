import type { ChapterContent } from '@/data/types';
import { diagram,entries,switchOnly,trunks } from './shared';
export const trunk:ChapterContent={
 lead:'Transporter plusieurs VLAN entre deux équipements avec un trunk 802.1Q.',
 explanation:['Sur un trunk 802.1Q, un identifiant accompagne habituellement les trames des VLAN transportés. Le VLAN natif est normalement transmis sans marquage, sauf option de marquage de la plateforme. Le VLAN natif doit correspondre aux deux extrémités.','Le trunk ressemble à une ligne commune avec plusieurs destinations sur les étiquettes. La liste des VLAN autorisés détermine ce qui passe. DTP, s’il est disponible, négocie le mode : auto + auto ne suffit pas ; desirable peut négocier avec auto. Un trunk de TP fixe est souvent plus simple à vérifier.'],
 topology:diagram('Une liaison inter-switch','Les deux extrémités du trunk autorisent VLAN 10 et 20 et définissent le même natif.',['Switch A','G0/1'],['Trunk','802.1Q'],['Switch B','G0/1']),
 commands:entries('trunk',switchOnly,[
 ['mode','switchport mode trunk','(config-if)#','Force le mode trunk.','La configuration doit être cohérente aux deux extrémités.',{verify:'show interfaces trunk'}],
 ['encapsulation','switchport trunk encapsulation dot1q','(config-if)#','Choisit 802.1Q sur les matériels qui proposent plusieurs encapsulations.','Un switch 802.1Q uniquement n’a généralement pas besoin de cette commande.',{versionNote:'Ne l’ajoutez pas si le modèle ne la propose pas.'}],
 ['native','switchport trunk native vlan 99','(config-if)#','Choisit le VLAN natif.','Réservez-le et alignez-le avec l’autre extrémité.',{syntax:'switchport trunk native vlan vlan-id'}],
 ['allowed','switchport trunk allowed vlan 10,20,99','(config-if)#','Remplace la liste des VLAN autorisés.','Réutiliser la commande sans add ou remove peut retirer involontairement des VLAN.',{syntax:'switchport trunk allowed vlan liste'}],
 ['add','switchport trunk allowed vlan add 30','(config-if)#','Ajoute le VLAN 30 à la liste existante.','Vérifiez sa création et son autorisation des deux côtés.',{undo:'switchport trunk allowed vlan remove 30'}],
 ['nonegotiate','switchport nonegotiate','(config-if)#','Désactive l’émission de négociation DTP sur un mode fixe.','L’autre côté doit être configuré explicitement.',{versionNote:'Non disponible sur toutes les plateformes ou combinaisons de modes.'}],
 ['show','show interfaces trunk','#','Affiche les trunks et leurs VLAN.','Lisez le VLAN natif, les VLAN autorisés et ceux réellement en transfert.'],
 ['dtp','show dtp interface','#','Affiche l’état DTP sur les plateformes compatibles.','Confirmez le mode négocié ; le résultat n’est pas pris en charge sur tous les Catalyst.',{versionNote:'La commande dépend du support DTP et de l’image IOS.'}],
 ]),config:{intro:'Sur chacun des deux switches de TP, créez les mêmes VLAN. Configurez chacun des ports inter-switch de la même façon, avec le nom d’interface correct.',code:'configure terminal\ninterface GigabitEthernet0/1\n switchport mode trunk\n switchport trunk native vlan 99\n switchport trunk allowed vlan 10,20,99\n switchport nonegotiate\nend\nshow interfaces trunk'},
 verification:['Vérifiez mode, natif et liste de VLAN sur les deux équipements.','Reliez deux PC du même VLAN à des switches différents et testez la communication.'],
 troubleshooting:['Un seul VLAN ne passe pas : vérifiez existence, autorisation et état STP.','Si aucun ne passe, vérifiez le lien physique, le mode opérationnel et la configuration du voisin.'],
 exam:['Allowed VLAN et native VLAN sont deux réglages distincts.','Sur les modèles sans choix d’encapsulation, l’absence de la commande dot1q ne signifie pas que le trunk ne fonctionne pas.'],references:[trunks],
};
