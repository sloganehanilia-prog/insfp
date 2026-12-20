import type { CiscoCommand, Device } from '@/data/types';
import { command, ref } from '../helpers';
export {all,diagram,ref,router,routed,switchOnly,switching} from '../helpers';
export type Cmd=[string,string,string,string,string?,Partial<CiscoCommand>?];
export function entries(prefix:string,device:Device[],rows:Cmd[]):CiscoCommand[]{return rows.map(([id,text,mode,description,details,extra])=>command(`${prefix}-${id}`,text,mode,device,description,details??'Vérifiez l’effet dans le sous-mode ou sur l’interface concernés.',{level:'intermédiaire',...extra}));}
export const lyr2=ref('Catalyst 9300 Layer 2 Configuration Guide','https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/lyr2/b_1718_lyr2_9300_cg.pdf');
export const trunks=ref('Configure VLAN Trunks','https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/vlan/vlan-configuration-guide/configure-vlan-trunks.html');
export const hw=ref('Configuring Interface Characteristics','https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/software/release/26-x/configuration_guide/int_hw/b_26x_int_and_hw_9200_cg/configuring_interface_characteristics.html');
