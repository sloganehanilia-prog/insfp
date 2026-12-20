import type { CiscoCommand, Device, Level, Reference, Topology } from '@/data/types';
export const router:Device[]=['Routeur'];
export const switchOnly:Device[]=['Switch','Switch L3'];
export const all:Device[]=['Switch','Switch L3','Routeur'];
export const routed:Device[]=['Routeur','Switch L3'];
export function command(id:string,text:string,mode:string,device:Device[],description:string,details:string,extra:Partial<Omit<CiscoCommand,'id'|'command'|'mode'|'device'|'description'|'details'>>={}):CiscoCommand{return {id,command:text,mode,device,description,details,level:'débutant',syntax:text,example:text,tags:[id.split('-')[0]],...extra};}
export const ref=(name:string,url:string):Reference=>({name:`Cisco, ${name}`,url});
export const diagram=(label:string,caption:string,...nodes:(string|[string,string])[]):Topology=>({label,caption,nodes:nodes.map(n=>typeof n==='string'?{label:n}:{label:n[0],note:n[1]})});
export const ios=ref('Configuration Fundamentals Command Reference','https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fundamentals/command/Cisco_IOS_Configuration_Fundamentals_Command_Reference.pdf');
export const basics=ref('Basic Router Configuration','https://www.cisco.com/c/en/us/td/docs/routers/access/1900/software/configuration/guide/Software_Configuration/appendixAcli.html');
export const ping=ref('Understand the Ping and Traceroute Commands','https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-software-releases-121-mainline/12778-ping-traceroute.html');
export const tcp=ref('Troubleshooting TCP/IP','https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1907.html');
export const switching=ref('Catalyst 4500 IOS XE Command Reference, show commands','https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst4500/XE3-11-0E/command/reference/xe-311-cmd/show1.html');
