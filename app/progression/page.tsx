import {Progress} from '@/components/StudyDashboard';
import {chapters} from '@/data/chapters';
export const metadata={title:'Progression'};
export default function Page(){return <section className="study-tool"><p className="eyebrow">RÉVISION / SUR CET APPAREIL</p><h1>Progression</h1><p className="intro">Données locales à ce navigateur, sans compte ni synchronisation.</p><Progress chapters={chapters.map(({slug,title,number,level})=>({slug,title,number,level}))}/></section>;}
