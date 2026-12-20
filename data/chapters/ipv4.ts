import type { ChapterContent } from '@/data/types';
import { diagram,ref } from './helpers';
export const ipv4:ChapterContent={
 lead:'Trouver le réseau, la plage d’hôtes et la diffusion à partir d’une adresse et d’un préfixe.',
 explanation:['Une adresse IPv4 comporte 32 bits. Le préfixe /n indique combien de bits identifient le réseau. Le reste identifie l’hôte pour un sous-réseau courant. /26 correspond à 255.255.255.192 : les blocs du dernier octet commencent à 0, 64, 128 et 192.','Les anciennes classes A, B et C supposaient des masques par défaut /8, /16 et /24. D est associé au multicast et E à l’espace réservé. Pour un exercice moderne, utilisez le préfixe fourni plutôt que de déduire le masque de la classe.','Les plages privées RFC 1918 sont 10.0.0.0/8, 172.16.0.0/12 et 192.168.0.0/16. Un /26 ordinaire contient 64 adresses, dont 62 hôtes utilisables. Les /31 point à point et /32 sont des cas particuliers.'],
 topology:diagram('Un /26 dans 192.0.2.0/24','Le bloc 64 à 127 contient 192.0.2.70.',['Réseau','192.0.2.64'],['Hôtes','192.0.2.65 à .126'],['Diffusion','192.0.2.127']),
 commands:[],config:{intro:'Dans un TP, placez 192.0.2.70/26 et 192.0.2.126/26 sur deux PC du même switch. Ajoutez un troisième PC à 192.0.2.130/26. Prédisez lesquels communiquent directement avant de tester.'},
 verification:['Réseau = adresse IP ET masque. Pour 192.0.2.70/26 : réseau .64, diffusion .127.','L’adresse .130 appartient au bloc .128/26 et nécessite du routage pour joindre .70.'],
 troubleshooting:['Si le résultat donne .0/26, reprenez les bornes par multiples de 64 ou faites le ET binaire.','Deux machines du même switch peuvent appartenir à des sous-réseaux distincts. Vérifiez le masque des deux côtés.'],
 exam:['Ajouter un bit au préfixe divise la taille du bloc par deux.','On ne retire pas systématiquement deux adresses : /31 et /32 ont des usages particuliers.'],
 references:[ref('Configure IP Addresses and Unique Subnets for New Users','https://www.cisco.com/c/en/us/support/docs/ip/routing-information-protocol-rip/13788-3.html'),{name:'IETF, RFC 1918: Address Allocation for Private Internets',url:'https://www.rfc-editor.org/rfc/rfc1918'}],
};
