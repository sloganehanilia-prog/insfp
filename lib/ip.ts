export function parseIPv4(text:string):number{
 const pieces=text.trim().split('.');
 if(pieces.length!==4||pieces.some(p=>!/^\d{1,3}$/.test(p)||+p>255))throw Error('Saisissez une adresse IPv4 entre 0.0.0.0 et 255.255.255.255.');
 return pieces.reduce((n,p)=>n*256+Number(p),0);
}
export const formatIPv4=(n:number)=>[24,16,8,0].map(shift=>(n>>>shift)&255).join('.');
export function prefixToMask(prefix:number){if(!Number.isInteger(prefix)||prefix<0||prefix>32)throw Error('Le préfixe doit être un entier de 0 à 32.');return prefix===0?0:(0xffffffff<<(32-prefix))>>>0;}
export function maskToPrefix(mask:number){const bits=mask.toString(2).padStart(32,'0');if(!/^1*0*$/.test(bits))throw Error('Le masque doit avoir des bits 1 contigus.');return bits.indexOf('0')===-1?32:bits.indexOf('0');}
export const networkOf=(ip:number,mask:number)=>(ip&mask)>>>0;
export const onSubnet=(a:number,b:number,mask:number)=>networkOf(a,mask)===networkOf(b,mask);
export function parseNetwork(text:string){const [addr,length,...rest]=text.trim().split('/');if(!addr||length===undefined||rest.length)throw Error('Saisissez une adresse et un préfixe, par exemple 192.0.2.70/26.');const ip=parseIPv4(addr);const prefix=/^\d{1,2}$/.test(length)?+length:maskToPrefix(parseIPv4(length));const mask=prefixToMask(prefix);return {ip,prefix,mask};}
export function ipv4Block(ip:number,prefix:number){const mask=prefixToMask(prefix);const network=networkOf(ip,mask),count=2**(32-prefix),last=network+count-1;return {mask,network,last,count,wildcard:(~mask)>>>0,firstHost:network+(prefix<31?1:0),lastHost:last-(prefix<31?1:0),hosts:count-(prefix<31?2:0)};}

export function vlsm(base:string,requirements:string){
 const input=parseNetwork(base), parent=ipv4Block(input.ip,input.prefix);
 const rows=requirements.split(/[,;\s]+/).filter(Boolean);
 if(!rows.length||rows.length>32||rows.some(n=>!/^\d{1,10}$/.test(n)||+n<1||+n>4294967294))throw Error('Renseignez 1 à 32 besoins valides (hôtes entiers positifs).');
 const requests=rows.map((n,i)=>({hosts:+n,index:i+1})).sort((a,b)=>b.hosts-a.hosts||a.index-b.index);
 let cursor=parent.network;
 const allocations=requests.map(({hosts,index})=>{const prefix=32-Math.max(2,Math.ceil(Math.log2(hosts+2)));const size=2**(32-prefix);const addr=Math.ceil(cursor/size)*size;const block=ipv4Block(addr,prefix);if(block.last>parent.last)throw Error(`Le bloc parent ne suffit pas pour le besoin ${index} (${hosts} hôtes).`);cursor=block.last+1;return {...block,requested:hosts,index,prefix};});
 return {allocations,parent,prefix:input.prefix,unused:parent.last-cursor+1};
}
export function compressIPv6(raw:string){
 let text=raw.trim().toLowerCase(); if(text.includes('%')||text.includes('/'))throw Error('Saisissez une adresse IPv6 seule, sans préfixe ni zone.');
 if(text.includes('.')){const pos=text.lastIndexOf(':');if(pos<0)throw Error('Une IPv4 seule ne constitue pas une adresse IPv6.');const value=parseIPv4(text.slice(pos+1));text=`${text.slice(0,pos+1)}${(value>>>16).toString(16)}:${(value&65535).toString(16)}`;}
 const runs=text.split('::');if(runs.length>2)throw Error('Une adresse IPv6 ne peut contenir qu’un seul ::.');
 const left=runs[0]?runs[0].split(':'):[];const right=runs.length===2&&runs[1]?runs[1].split(':'):[];
 const total=left.length+right.length;
 if([...left,...right].some(part=>!/^[0-9a-f]{1,4}$/.test(part))||(runs.length===1?total!==8:total>=8))throw Error('Adresse IPv6 invalide.');
 const rawGroups=runs.length===1?left:[...left,...Array<string>(8-total).fill('0'),...right];
 const groups=rawGroups.map(v=>parseInt(v,16).toString(16));
 const expanded=groups.map(group=>group.padStart(4,'0')).join(':');
 let runStart=-1,runLength=1;
 for(let i=0;i<8;){if(groups[i]!=='0'){i++;continue;}let j=i+1;while(j<8&&groups[j]==='0')j++;if(j-i>runLength){runStart=i;runLength=j-i;}i=j;}
 const mapped=groups.slice(0,5).every(v=>v==='0')&&groups[5]==='ffff';
 const compressed=mapped?`::ffff:${formatIPv4(parseInt(groups[6],16)*65536+parseInt(groups[7],16))}`:runStart<0?groups.join(':'):`${groups.slice(0,runStart).join(':')}::${groups.slice(runStart+runLength).join(':')}`;
 return {expanded,compressed};
}
export function convertNumber(raw:string,base:number){
 const text=raw.trim();const expr=base===2?/^[01]{1,64}$/:base===10?/^\d{1,20}$/:base===16?/^[0-9a-f]{1,16}$/i:null;
 if(!expr?.test(text))throw Error('Saisissez un entier non signé sans préfixe ni séparateur (au plus 64 bits).');
 const value=BigInt(`${base===2?'0b':base===16?'0x':''}${text}`);
 if(value>=BigInt('18446744073709551616'))throw Error('La valeur dépasse 64 bits.');
 return {binary:value.toString(2),decimal:value.toString(10),hex:value.toString(16).toUpperCase()};
}
