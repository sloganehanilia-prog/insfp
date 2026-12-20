import {labDevice,run,type SimState} from './ios-simulator';
import {formatIPv4,ipv4Block,maskToPrefix,onSubnet,parseIPv4,prefixToMask} from './ip';
export const nodes=[{id:'pc-a',label:'PC A',kind:'pc'},{id:'sw-a',label:'SW A',kind:'switch'},{id:'r1',label:'Routeur R1',kind:'router'},{id:'sw-b',label:'SW B',kind:'switch'},{id:'pc-b',label:'PC B',kind:'pc'}] as const;
export type Node=typeof nodes[number]['id'];
export type Host={address:string;prefix:string;gateway:string};
export type HostId='pc-a'|'pc-b';
export type DeviceId='sw-a'|'r1'|'sw-b';
export const isHost=(id:Node):id is HostId=>id==='pc-a'||id==='pc-b';
type Endpoint={node:Node;port:string};
const linkData:[Endpoint,Endpoint][]=[
 [{node:'pc-a',port:'Ethernet'},{node:'sw-a',port:'FastEthernet0/1'}],
 [{node:'sw-a',port:'GigabitEthernet0/1'},{node:'r1',port:'GigabitEthernet0/0'}],
 [{node:'r1',port:'GigabitEthernet0/1'},{node:'sw-b',port:'GigabitEthernet0/1'}],
 [{node:'sw-b',port:'FastEthernet0/1'},{node:'pc-b',port:'Ethernet'}],
];
export const labLinks=linkData;
export type NetLab={hosts:Record<HostId,Host>;devices:Record<DeviceId,SimState>;links:boolean[]};
function boot(device:SimState,commands:string[]){return commands.reduce((state,command)=>run(state,command).state,device);}
export function newLab(configured=true):NetLab{
 const router=labDevice('R1',true);
 return {links:[true,true,true,true],hosts:{'pc-a':{address:'192.0.2.10',prefix:'24',gateway:'192.0.2.1'},'pc-b':{address:'198.51.100.10',prefix:'24',gateway:'198.51.100.1'}},devices:{'sw-a':labDevice('SW-A',false),'sw-b':labDevice('SW-B',false),'r1':configured?boot(router,['enable','configure terminal','interface Gi0/0','ip address 192.0.2.1 255.255.255.0','no shutdown','exit','interface Gi0/1','ip address 198.51.100.1 255.255.255.0','no shutdown','end','disable']):router}};
}
const port=(lab:NetLab,node:DeviceId,name:string)=>lab.devices[node].running.ports.find(p=>p.name===name);
export function linkStatus(lab:NetLab,index:number){return Boolean(lab.links[index]&&linkData[index].every(endpoint=>isHost(endpoint.node)||port(lab,endpoint.node,endpoint.port)?.up));}
export function validateHost(value:Host){const addr=parseIPv4(value.address),gateway=parseIPv4(value.gateway);if(!/^\d{1,2}$/.test(value.prefix))throw Error('Le préfixe doit être un entier de 0 à 32.');const mask=prefixToMask(+value.prefix),network=ipv4Block(addr,+value.prefix);if(addr<network.firstHost||addr>network.lastHost)throw Error('Adresse de réseau ou de diffusion : choisissez une adresse d’hôte.');return {address:formatIPv4(addr),prefix:String(+value.prefix),gateway:formatIPv4(gateway),mask,addr};}
function side(lab:NetLab,id:HostId){const left=id==='pc-a';return {id,left,sw:left?'sw-a' as const:'sw-b' as const,routerPort:left?'GigabitEthernet0/0':'GigabitEthernet0/1',links:left?[0,1]:[2,3]};}
function reachAccess(lab:NetLab,id:HostId):string|undefined{const s=side(lab,id);if(s.links.some(i=>!linkStatus(lab,i)))return `${id==='pc-a'?'Côté A':'Côté B'} : un port ou une liaison est hors service.`;const access=port(lab,s.sw,'FastEthernet0/1'),uplink=port(lab,s.sw,'GigabitEthernet0/1');if(access?.style!=='access'||uplink?.style!=='access'||access.vlan!==uplink.vlan)return `${id==='pc-a'?'Côté A':'Côté B'} : ports d’accès et de liaison vers le routeur dans des VLAN incompatibles.`;}
const fail=(reason:string)=>({ok:false,reason});
export function pingLab(lab:NetLab,source:Node,target:string):{ok:boolean;reason:string}{
 let wanted:number;try{wanted=parseIPv4(target);}catch{return fail('La cible doit être une IPv4 du laboratoire.');}
 const hosts=Object.entries(lab.hosts) as [HostId,Host][];
 const targetHost=hosts.find(([,h])=>parseIPv4(h.address)===wanted);
 const targetR=lab.devices.r1.running.ports.find(p=>p.ip&&parseIPv4(p.ip)===wanted);
 if(!targetHost&&!targetR)return fail('Cette IPv4 n’est attribuée à aucun nœud de cette topologie.');
 if(source==='sw-a'||source==='sw-b')return fail('Cette maquette ne modélise pas le ping depuis les switches. Choisissez un PC ou R1.');
 const sourceHost=isHost(source)?validateHost(lab.hosts[source]):undefined;
 if(isHost(source)&&targetHost?.[0]===source)return {ok:true,reason:'Adresse locale du PC. Ce test ne traverse aucun lien.'};
 if(source==='r1'&&targetR?.up)return {ok:true,reason:'Adresse locale du routeur. Ce test ne vérifie pas le chemin vers un PC.'};
 for(const hostId of Array.from(new Set([...(isHost(source)?[source]:[]),...(targetHost?[targetHost[0]]:[])]))){
   const problem=reachAccess(lab,hostId);if(problem)return fail(problem);
   const host=validateHost(lab.hosts[hostId]);const router=port(lab,'r1',side(lab,hostId).routerPort);
   if(!router?.ip||!router.mask)return fail('L’interface du routeur de ce LAN n’a pas d’IPv4.');
   const ip=parseIPv4(router.ip),mask=parseIPv4(router.mask);maskToPrefix(mask);
   if(!onSubnet(host.addr,ip,host.mask)||!onSubnet(ip,host.addr,mask))return fail('Le poste et son interface de routeur ne se trouvent pas dans le même sous-réseau.');
   const directlyOnHostSide=source==='r1'&&targetHost?.[0]===hostId || targetR?.name===router.name&&isHost(source)&&hostId===source;
   if(!directlyOnHostSide&&parseIPv4(host.gateway)!==ip)return fail('Passerelle d’un PC absente ou incorrecte pour le chemin aller ou retour.');
 }
 if(targetR&&!targetR.up)return fail('L’interface de destination de R1 est hors service.');
 if(sourceHost&&targetHost&&onSubnet(sourceHost.addr,wanted,sourceHost.mask))return fail('Le PC traite la destination comme locale, mais les deux postes sont séparés par R1. Vérifiez les masques.');
 return {ok:true,reason:targetHost&&isHost(source)?'Chemin aller et retour valides via R1.':'La destination est joignable dans la maquette.'};
}
