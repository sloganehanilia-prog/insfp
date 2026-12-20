'use client';
import { useSyncExternalStore } from 'react';
export type Study = { done:string[]; favorites:string[]; last:string|null };
const key='insfp.etude.v1', eventName='insfp:etude';
const empty:Study={done:[],favorites:[],last:null};
let fallback:string|null=null;
function current(){try{return localStorage.getItem(key) ?? fallback ?? '';}catch{return fallback??'';}}
function subscribe(callback:()=>void){window.addEventListener('storage',callback);window.addEventListener(eventName,callback);return ()=>{window.removeEventListener('storage',callback);window.removeEventListener(eventName,callback);};}
function parse(raw:string):Study{try{const data=JSON.parse(raw);const list=(value:unknown)=>Array.isArray(value)?value.filter((item):item is string=>typeof item==='string'):[];return {done:list(data.done),favorites:list(data.favorites),last:typeof data.last==='string'?data.last:null};}catch{return empty;}}
export function useStudy(){return parse(useSyncExternalStore(subscribe,current,()=>''));}
export function updateStudy(change:(state:Study)=>Study){const next=JSON.stringify(change(parse(current())));fallback=next;try{localStorage.setItem(key,next);}catch{/* Session-only fallback. */}window.dispatchEvent(new Event(eventName));}
