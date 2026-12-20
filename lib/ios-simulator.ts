/* Deterministic local teaching model; no network or command execution. */
type Mode='user'|'exec'|'global'|'interface'|'vlan'|'line';
type Port={name:string;ip?:string;mask?:string;up:boolean;vlan:number;style:'access'|'trunk'|'routed';description?:string};
type Config={hostname:string;ports:Port[];vlans:Record<number,string>};
export type SimState={mode:Mode;active:string;running:Config;saved:Config|null};
const ports=['FastEthernet0/1','FastEthernet0/2','GigabitEthernet0/1','GigabitEthernet0/2'];
export const initial=():SimState=>({mode:'user',active:'',saved:null,running:{hostname:'Switch',vlans:{1:'default'},ports:ports.map(name=>({name,up:true,vlan:1,style:'access'}))}});
const suffix={user:'>',exec:'#',global:'(config)#',interface:'(config-if)#',vlan:'(config-vlan)#',line:'(config-line)#'};
export const prompt=(s:SimState)=>`${s.running.hostname}${suffix[s.mode]}`;
const shows=['show running-config','show startup-config','show ip interface brief','show vlan brief','show interfaces status','show version'];
const list:Record<Mode,string[]>={user:['enable','show version','exit'],exec:['configure terminal','disable','write memory','copy running-config startup-config',...shows,'exit'],global:['hostname','interface','vlan','line console 0','line vty 0 4','do show','end','exit'],interface:['ip address','no ip address','switchport mode access','switchport mode trunk','switchport access vlan','no switchport','shutdown','no shutdown','description','no description','do show','end','exit'],vlan:['name','do show','end','exit'],line:['do show','end','exit']};
const words=(value:string)=>value.trim().split(/\s+/);
export function help(s:SimState,input=''):string[]{const tokens=words(input.toLowerCase());return list[s.mode].filter(k=>{const full=words(k);return tokens.length<=full.length&&tokens.every((t,i)=>full[i].startsWith(t));});}
export function complete(s:SimState,input:string):string{const found=help(s,input);return input.trim()&&found.length===1&&found[0]!==input.trim()?`${found[0]} `:input;}
const validIp=(x:string)=>/^(?:\d{1,3}\.){3}\d{1,3}$/.test(x)&&x.split('.').every(n=>+n<=255);
const validMask=(x:string)=>validIp(x)&&/^1+0*$/.test(x.split('.').map(n=>(+n).toString(2).padStart(8,'0')).join(''));
function configText(c:Config):string{
 const vlans=Object.entries(c.vlans).filter(([id])=>id!=='1').flatMap(([id,name])=>[`vlan ${id}`,` name ${name}`,'!']);
 const ps=c.ports.flatMap(p=>[`interface ${p.name}`,...(p.description?[` description ${p.description}`]:[]),...(p.ip?[` ip address ${p.ip} ${p.mask}`]:[]),...(!p.name.startsWith('Vlan')?[p.style==='routed'?' no switchport':` switchport mode ${p.style}`]:[]),...(p.style==='access'&&p.vlan!==1?[` switchport access vlan ${p.vlan}`]:[]),...(!p.up?[' shutdown']:[]),'!']);
 return ['Building configuration...','!','! Simulated IOS configuration',`hostname ${c.hostname}`,'!',...vlans,...ps,'end'].join('\n');
}
function show(s:SimState,cmd:string):string|undefined{const {running:c,saved}=s;
 if(cmd==='show version')return 'IOS Training Model · état local, aucune connexion réseau.';
 if(cmd==='show running-config')return configText(c);
 if(cmd==='show startup-config')return saved?configText(saved):'startup-config is not present';
 if(cmd==='show ip interface brief')return ['Interface          IP-Address      Stat.',...c.ports.map(p=>`${p.name.padEnd(19)}${(p.ip??'unassigned').padEnd(16)}${p.up?'up':'admin down'}`)].join('\n');
 if(cmd==='show vlan brief')return ['VLAN  Name           Status      Ports',...Object.entries(c.vlans).map(([id,name])=>`${id.padEnd(6)}${name.padEnd(15)} active      ${c.ports.filter(p=>p.style==='access'&&p.vlan===+id).map(p=>p.name).join(', ')}`)].join('\n');
 if(cmd==='show interfaces status')return ['Port                        Status    VLAN',...c.ports.filter(p=>!p.name.startsWith('Vlan')).map(p=>`${p.name.padEnd(28)}${(p.up?'up':'disabled').padEnd(10)}${p.style==='access'?p.vlan:p.style}`)].join('\n');
}
const alias:Record<string,string>={'en':'enable','conf t':'configure terminal','config t':'configure terminal','sh run':'show running-config','show run':'show running-config','sh start':'show startup-config','sh ip int br':'show ip interface brief','show ip int br':'show ip interface brief','sh vlan br':'show vlan brief','wr':'write memory','no shut':'no shutdown','shut':'shutdown'};
export function run(s:SimState,input:string):{state:SimState;output:string}{
 const raw=input.trim().slice(0,140);if(!raw)return {state:s,output:''};
 const original=words(raw).join(' '),line=original.toLowerCase(),cmd=Object.prototype.hasOwnProperty.call(alias,line)?alias[line]:line;const [word,...args]=words(cmd);
 const next=(patch:Partial<SimState>,output='')=>({state:{...s,...patch},output});
 const same=(output='')=>({state:s,output});
 const bad=()=>same(`${' '.repeat(prompt(s).length+1)}^\n% Invalid input detected at '^' marker.`);
 const save=()=>next({saved:{...s.running,ports:s.running.ports.map(p=>({...p})),vlans:{...s.running.vlans}}},'Building configuration...\n[OK] (dans cette session)');
 const setPort=(patch:Partial<Port>)=>next({running:{...s.running,ports:s.running.ports.map(p=>p.name===s.active?{...p,...patch}:p)}});
 if(cmd.endsWith('?'))return same(help(s,cmd.slice(0,-1)).join('\n')||'% Unrecognized command');
 if(cmd==='exit')return s.mode==='user'?same('Fin de session (simulée).'):next({mode:s.mode==='exec'?'user':s.mode==='global'?'exec':'global',active:''});
 if(cmd==='end'&&s.mode!=='exec'&&s.mode!=='user')return next({mode:'exec',active:''});
 if(s.mode==='user'){if(cmd==='enable')return next({mode:'exec'});if(cmd==='show version')return same(show(s,cmd));return bad();}
 if(s.mode==='exec'){if(cmd==='disable')return next({mode:'user'});if(cmd==='configure terminal')return next({mode:'global'},'Enter configuration commands, one per line. End with CNTL/Z.');if(cmd==='write memory'||cmd==='copy running-config startup-config')return save();return same(show(s,cmd)??bad().output);}
 if(word==='do'&&args[0]==='show')return same(show(s,args.join(' '))??bad().output);
 if(s.mode==='global'){
   if(word==='hostname'&&args.length===1&&/^[a-z][a-z0-9-]{0,31}$/i.test(args[0]))return next({running:{...s.running,hostname:words(original)[1]}});
   if(word==='vlan'&&args.length===1&&/^\d{1,4}$/.test(args[0])&&+args[0]>=1&&+args[0]<=4094){const id=+args[0];const vlans={...s.running.vlans};if(!vlans[id]){if(Object.keys(vlans).length>=32)return same('% Limite du modèle : 32 VLAN.');vlans[id]=`VLAN${String(id).padStart(4,'0')}`;}return next({running:{...s.running,vlans},mode:'vlan',active:String(id)});}
   if(word==='interface'){
     const id=args.join('').toLowerCase();const found=s.running.ports.find(p=>p.name.toLowerCase()===id||p.name.toLowerCase().replace('fastethernet','fa').replace('gigabitethernet','gi')===id||p.name.toLowerCase().replace('gigabitethernet','g')===id);
     if(found)return next({mode:'interface',active:found.name});
     const svi=/^vlan(\d{1,4})$/.exec(id);if(svi&&s.running.vlans[+svi[1]]){const name=`Vlan${+svi[1]}`;if(s.running.ports.some(p=>p.name===name))return next({mode:'interface',active:name});return next({mode:'interface',active:name,running:{...s.running,ports:[...s.running.ports,{name,up:false,vlan:+svi[1],style:'routed'}]}});}
     return same('% Interface inconnue. Essayez Fa0/1, Gi0/1 ou VlanN après création du VLAN.');
   }
   if(cmd==='line console 0'||cmd==='line vty 0 4')return next({mode:'line',active:cmd});
 }
 if(s.mode==='vlan'&&word==='name'&&args.length===1&&/^[a-z\d_-]{1,24}$/.test(args[0]))return next({running:{...s.running,vlans:{...s.running.vlans,[+s.active]:words(original)[1]}}});
 if(s.mode==='interface'){
   const p=s.running.ports.find(p=>p.name===s.active);if(!p)return bad();const physical=!p.name.startsWith('Vlan');
   if(cmd==='shutdown'||cmd==='no shutdown')return setPort({up:cmd==='no shutdown'});
   if(word==='description'&&args.length)return setPort({description:words(original).slice(1).join(' ').slice(0,60)});
   if(cmd==='no description')return setPort({description:undefined});
   if(cmd==='no switchport'&&physical)return setPort({style:'routed'});
   if((cmd==='switchport mode trunk'||cmd==='switchport mode access')&&physical)return setPort({style:cmd.endsWith('trunk')?'trunk':'access',ip:undefined,mask:undefined});
   if(word==='switchport'&&args[0]==='access'&&args[1]==='vlan'&&args.length===3&&physical&&p.style==='access'&&s.running.vlans[+args[2]])return setPort({vlan:+args[2]});
   if(cmd==='no ip address')return setPort({ip:undefined,mask:undefined});
   if(word==='ip'&&args[0]==='address'&&args.length===3){if(p.style!=='routed')return same('% Port de couche 2. Utilisez une SVI de TP ou no switchport.');if(!validIp(args[1])||!validMask(args[2]))return same('% Adresse IPv4 ou masque invalide.');return setPort({ip:args[1],mask:args[2]});}
 }
 return bad();
}

export function labDevice(hostname:string,router:boolean):SimState {
 const blank=initial();
 return {...blank,running:router?{hostname,vlans:{},ports:[0,1].map(i=>({name:`GigabitEthernet0/${i}`,up:false,vlan:0,style:'routed'}))}:{...blank.running,hostname}};
}
