import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import Shell from '@/components/Shell';
import SignatureFooter from '@/components/SignatureFooter';

export const metadata: Metadata = { title: { default: 'INSFP 2026/2027 | Cisco de A à Z', template: '%s | INSFP Cisco' }, description: 'Un parcours de révision en français pour apprendre les réseaux et Cisco IOS et préparer le BTS.' };
const themeInit = "try{if(localStorage.getItem('insfp.theme')==='light')document.documentElement.dataset.theme='light'}catch{}";
export default function RootLayout({children}: Readonly<{children:React.ReactNode}>) {
  return <html lang="fr" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeInit}} /></head><body><a className="skip-link" href="#contenu">Aller au contenu</a><Shell><main id="contenu" tabIndex={-1} className="content">{children}</main><SignatureFooter /></Shell></body></html>;
}
