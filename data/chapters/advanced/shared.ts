import type { Device } from '@/data/types';
import { entries,type Cmd } from '../intermediate/shared';
export {diagram,ref,router,routed,switchOnly,all} from '../helpers';
export const adv=(prefix:string,device:Device[],rows:Cmd[])=>entries(prefix,device,rows.map(([id,text,mode,label,details,extra])=>[id,text,mode,label,details,{...extra,level:'avancé'}]));
