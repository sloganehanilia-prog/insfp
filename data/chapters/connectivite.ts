import type { ChapterContent } from '@/data/types';
import { all,command,diagram,ping,ref,switching,tcp } from './helpers';
export const connectivite:ChapterContent={
 lead:'Diagnostiquer un problème du port physique jusqu’au chemin IP, sans confondre symptôme et cause.',
 explanation:['Commencez localement : câble, ports actifs, appartenance au bon VLAN et masque. Vérifiez ensuite la résolution locale puis la passerelle. Enfin, testez l’adresse distante et la route de retour.','Ping émet des requêtes ICMP Echo. Traceroute explore le chemin en faisant varier le TTL ; les réponses attendues peuvent être filtrées ou ne pas revenir. Pensez au réseau comme à un aller et un retour : une seule direction fonctionnelle ne suffit pas.'],
 topology:diagram('Tests du plus proche au plus éloigné','Testez le voisin et la passerelle avant d’interpréter les résultats distants.',['PC de TP','192.0.2.10'],['Passerelle','192.0.2.1'],['Réseau distant','198.51.100.0/24']),
 commands:[
 command('test-ping','ping 192.0.2.10','>',all,'Vérifie un échange ICMP avec l’adresse cible.','Le résultat n’atteste pas qu’une application fonctionne. L’absence de réponse n’atteste pas non plus que la cible est éteinte.',{syntax:'ping adresse',output:'! réponse ; . absence de réponse dans le délai',versionNote:'Pour choisir une source ou des paramètres supplémentaires, consultez le ping étendu en mode privilégié.'}),
 command('test-traceroute','traceroute 198.51.100.10','>',all,'Affiche les sauts qui répondent aux sondes.','Un saut sans réponse peut tout de même transférer les paquets suivants.',{syntax:'traceroute adresse',output:'Une ligne par TTL ; * si la réponse n’est pas reçue à temps.',versionNote:'Sur certains matériels ou images Packet Tracer, la commande ou les options disponibles diffèrent.'}),
 command('test-if','show interfaces','#',all,'Consulte l’état détaillé et les compteurs des interfaces.','Lisez à la fois l’état physique et celui du protocole. Comparez l’évolution des compteurs, pas seulement un chiffre isolé.',{syntax:'show interfaces [type numéro]',example:'show interfaces GigabitEthernet0/0'}),
 command('test-cdp','show cdp neighbors','#',all,'Liste les voisins Cisco découverts sur les liens locaux.','Aide à vérifier que le port aboutit au bon voisin lorsque CDP est activé. Une liste vide ne suffit pas pour conclure à une panne.',{verify:'show cdp neighbors detail'}),
 ],
 config:{intro:'Sur votre topologie de TP, simulez deux réseaux séparés par un routeur configuré. Testez vers le voisin local, puis vers la passerelle, puis vers le poste distant. N’exécutez pas ces essais sur un réseau non autorisé.',code:'show ip interface brief\nshow interfaces\nshow cdp neighbors\nping 192.0.2.10\ntraceroute 198.51.100.10'},
 verification:['Confirmez source, destination, masque et chemin de retour. Comparez un test local réussi à un test distant échoué.','Utilisez show ip arp pour la correspondance IPv4 locale et show mac address-table sur le switch pour le port du voisin.'],
 troubleshooting:['Si deux postes du même LAN ne se joignent pas, vérifiez masque et VLAN avant de modifier des routes.','Si une étoile apparaît à un saut mais que le suivant répond, ne concluez pas que ce routeur est en panne.'],
 exam:['Un ping réussi ne valide ni DNS ni HTTP.','Un traceroute incomplet ne localise pas à lui seul la cause.'],
 references:[ping,switching,tcp,ref('Cisco Discovery Protocol Command Reference','https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/cdp/command/cdp-cr-book/cdp-cr-a1.html')],
};
