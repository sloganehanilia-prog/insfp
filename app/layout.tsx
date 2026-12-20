import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import OfflineSetup from '@/components/OfflineSetup';
import Shell from '@/components/Shell';
import SignatureFooter from '@/components/SignatureFooter';

const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const viewport = {themeColor:'#0a0e1a'};
export const metadata: Metadata = { metadataBase:new URL(deploymentHost?`https://${deploymentHost}`:'http://localhost:3000'), applicationName:'INSFP Cisco',openGraph:{type:'website',locale:'fr_DZ',siteName:'INSFP Cisco'}, title: { default: 'INSFP 2026/2027 | Cisco de A à Z', template: '%s | INSFP Cisco' }, description: 'Un parcours de révision en français pour apprendre les réseaux et Cisco IOS et préparer le BTS.' };
const themeInit = "try{if(localStorage.getItem('insfp.theme')==='light')document.documentElement.dataset.theme='light'}catch{}";
export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {
  return <html lang="fr" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeInit}} /></head><body><a className="skip-link" href="#contenu">Aller au contenu</a><Shell><main id="contenu" tabIndex={-1} className="content">{children}</main><SignatureFooter /></Shell><OfflineSetup /></body></html>;
}
