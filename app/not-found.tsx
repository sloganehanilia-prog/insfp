import Link from 'next/link';
import { buttonClass } from '@/components/ui/button';
export default function NotFound(){return <><p className="eyebrow">404 / PAGE INTROUVABLE</p><h1>Page introuvable</h1><p className="intro">Cette adresse ne correspond à aucune page de l’espace d’étude.</p><Link className={buttonClass('primary')} href="/parcours">Retour au parcours</Link></>;}
