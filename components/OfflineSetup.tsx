'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
export default function OfflineSetup(){const path=usePathname();useEffect(()=>{if(process.env.NODE_ENV!=='production'||!('serviceWorker'in navigator))return;let live=true;void navigator.serviceWorker.register('/sw.js').then(()=>navigator.serviceWorker.ready).then(reg=>{if(live)reg.active?.postMessage({type:'CACHE_CURRENT',assets:performance.getEntriesByType('resource').map(item=>new URL(item.name)).filter(url=>url.origin===location.origin&&url.pathname.startsWith('/_next/static/')).map(url=>url.pathname).slice(-24)});}).catch(()=>{});return()=>{live=false;};},[path]);return null;}
