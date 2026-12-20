import type { Chapter, ChapterContent, Level } from '@/data/types';
import { reseaux } from './reseaux';
import { cli } from './cli';
import { osi } from './osi';
import { ipv4 } from './ipv4';
import { ethernet } from './ethernet';
import { configuration } from './configuration';
import { acces } from './acces';
import { connectivite } from './connectivite';
import { switchLab } from './intermediate/switching';
import { vlan } from './intermediate/vlan';
import { trunk } from './intermediate/trunk';
import { interVlan } from './intermediate/inter-vlan';
import { vtp } from './intermediate/vtp';
import { stp } from './intermediate/stp';
import { etherchannel } from './intermediate/etherchannel';
import { staticRoutes } from './intermediate/static';
import { dhcp } from './intermediate/dhcp';
import { vlsm } from './intermediate/vlsm';
import { rip } from './advanced/rip';
import { ospf } from './advanced/ospf';
import { eigrp } from './advanced/eigrp';
import { acl } from './advanced/acl';
import { nat } from './advanced/nat';
import { fhrp } from './advanced/fhrp';
import { ipv6 } from './advanced/ipv6';
import { switchSecurity } from './advanced/switch-security';
import { services } from './advanced/services';
import { bgp } from './pro/bgp';
import { wan } from './pro/wan';
import { vpn } from './pro/vpn';
import { wifi } from './pro/wifi';
import { qos } from './pro/qos';
import { supervision } from './pro/supervision';
import { configManagement } from './pro/config-management';
import { automation } from './pro/automation';
import { troubleshooting } from './pro/troubleshooting';
import { project } from './pro/project';
export const levels = [
  {id:'debutant',level:'débutant',title:'Débutant',description:'Comprendre les réseaux, l’adressage et les premières commandes IOS.',range:[1,8]},
  {id:'intermediaire',level:'intermédiaire',title:'Intermédiaire',description:'Configurer des VLAN, des trunks, du routage statique et le DHCP.',range:[9,18]},
  {id:'avance',level:'avancé',title:'Avancé',description:'Mettre en place le routage dynamique et sécuriser les réseaux.',range:[19,27]},
  {id:'pro',level:'pro',title:'Professionnel',description:'Relier des sites et préparer le projet final type BTS.',range:[28,37]},
] as const;
const entries: [string,string][] = [
 ['introduction-reseaux','Introduction aux réseaux'], ['osi-tcp-ip','Modèles OSI et TCP/IP'], ['ipv4-sous-reseaux','Adressage IPv4 et sous-réseaux'], ['ethernet-mac-arp','Câblage, Ethernet, MAC et ARP'], ['modes-cli','Cisco IOS et modes CLI'], ['configuration-base','Configuration de base switch et routeur'], ['acces-distant','Accès distant : Telnet et SSH'], ['connectivite','Tests de connectivité'],
 ['switching','Switching'], ['vlan','VLAN'], ['trunk','Trunking 802.1Q'], ['routage-inter-vlan','Routage inter-VLAN'], ['vtp','VTP'], ['stp','STP, RSTP et PVST+'], ['etherchannel','EtherChannel'], ['routage-statique','Routage statique'], ['dhcp','DHCP'], ['vlsm','VLSM et plan d’adressage'],
 ['ripv2','RIPv2'], ['ospf','OSPF'], ['eigrp','EIGRP'], ['acl','Listes de contrôle d’accès (ACL)'], ['nat-pat','NAT et PAT'], ['redondance-passerelle','HSRP, VRRP et GLBP'], ['ipv6','IPv6'], ['securite-switch','Sécurité des switchs'], ['services-reseau','Services réseau'],
 ['bgp','BGP'], ['wan','WAN'], ['vpn','VPN'], ['wi-fi','Réseaux Wi-Fi'], ['qos','Qualité de service (QoS)'], ['supervision','Haute disponibilité et supervision'], ['gestion-config','Gestion des configurations'], ['automatisation','Automatisation et programmabilité'], ['depannage-avance','Dépannage avancé'], ['projet-final','Certifications et projet final'],
];
const content:Record<number,ChapterContent>={1:reseaux,2:osi,3:ipv4,4:ethernet,5:cli,6:configuration,7:acces,8:connectivite,9:switchLab,10:vlan,11:trunk,12:interVlan,13:vtp,14:stp,15:etherchannel,16:staticRoutes,17:dhcp,18:vlsm,19:rip,20:ospf,21:eigrp,22:acl,23:nat,24:fhrp,25:ipv6,26:switchSecurity,27:services,28:bgp,29:wan,30:vpn,31:wifi,32:qos,33:supervision,34:configManagement,35:automation,36:troubleshooting,37:project};
export const chapters:Chapter[]=entries.map(([slug,title],i)=>{ const number=i+1; const level: Level=number<=8?'débutant':number<=18?'intermédiaire':number<=27?'avancé':'pro';return {number,slug,title,level,content:content[number]}; });
export const available=chapters.filter(c=>c.content);
export const chapterCommandCount=new Set(available.flatMap(c=>c.content?.commands.map(k=>k.command) ?? [])).size;
