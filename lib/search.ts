import Fuse from 'fuse.js';
import {chapters} from '@/data/chapters';
const norm=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export type Result={title:string;caption:string;href:string;level:string;devices:string[];tags:string[]};
const list:Result[]=chapters.flatMap(ch=>[{title:ch.title,caption:`Chapitre ${ch.number}`,href:`/chapitre/${ch.slug}`,level:ch.level,devices:[],tags:[norm(ch.title)]},...ch.content?.commands.map(cmd=>({title:cmd.command,caption:`${ch.title} · ${cmd.mode}`,href:`/chapitre/${ch.slug}#commandes`,level:ch.level,devices:cmd.device,tags:cmd.tags}))??[]]);
const index=new Fuse(list.map(item=>({...item,searchTitle:norm(item.title),searchSummary:norm(item.caption),searchTags:item.tags.map(norm)})),{keys:[{name:'searchTitle',weight:3},'searchSummary','searchTags'],threshold:.32,ignoreLocation:true});
export function findStudy(query:string,level:string,device:string,protocol:string):Result[]{const q=norm(query.trim()).slice(0,120),tag=norm(protocol);const hits=q?index.search(q).map(h=>h.item):list;return hits.filter(hit=>(!level||hit.level===level)&&(!device||hit.devices.includes(device))&&(!tag||norm(`${hit.title} ${hit.caption} ${hit.tags.join(' ')}`).includes(tag))).slice(0,12);}
