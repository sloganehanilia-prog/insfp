import {expect,test} from '@playwright/test';
import {linkStatus,newLab,pingLab} from '../lib/network-lab';
import {run} from '../lib/ios-simulator';

test('le ping dépend du lien, des VLAN, du routeur et du retour',()=>{
 const lab=newLab();expect(pingLab(lab,'pc-a','198.51.100.10').ok).toBe(true);
 expect(pingLab(newLab(false),'pc-a','198.51.100.10').ok).toBe(false);
 lab.links[2]=false;expect(linkStatus(lab,2)).toBe(false);expect(pingLab(lab,'pc-a','198.51.100.10').reason).toContain('hors service');lab.links[2]=true;
 lab.hosts['pc-b'].gateway='198.51.100.2';expect(pingLab(lab,'pc-a','198.51.100.10').reason).toContain('retour');lab.hosts['pc-b'].gateway='198.51.100.1';
 for(const cmd of ['enable','configure terminal','vlan 20','exit','interface Fa0/1','switchport access vlan 20'])lab.devices['sw-a']=run(lab.devices['sw-a'],cmd).state;
 expect(pingLab(lab,'pc-a','198.51.100.10').reason).toContain('VLAN incompatibles');
});

test('le diagramme montre deux LAN et le ping suit la CLI du routeur',async({page})=>{
 await page.setViewportSize({width:1440,height:970});await page.goto('/simulateur/topologie');
 await page.getByRole('button',{name:'Tester depuis PC A'}).click();await expect(page.getByRole('status')).toContainText('Réponse simulée (4/4)');
 await page.getByRole('button',{name:/Routeur R1.*Routage local/}).click();
 const cli=page.getByRole('textbox',{name:'Commande du périphérique'});
 for(const line of ['enable','configure terminal','interface Gi0/0','shutdown']){await cli.fill(line);await cli.press('Enter');}
 await page.getByRole('button',{name:/PC A.*192.0.2.10/}).click();
 await page.getByRole('button',{name:'Tester depuis PC A'}).click();await expect(page.getByRole('status')).toContainText('hors service');
 await page.getByRole('button',{name:/Routeur R1.*Routage local/}).click();await cli.fill('no shutdown');await cli.press('Enter');
 await page.getByRole('button',{name:/PC A.*192.0.2.10/}).click();await page.getByRole('button',{name:'Tester depuis PC A'}).click();await expect(page.getByRole('status')).toContainText('Réponse simulée (4/4)');
 if(process.env.INSFP_CAPTURES)await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-maquette-bureau.png`,fullPage:true});
 await page.setViewportSize({width:390,height:850}); await page.evaluate(()=>window.scrollTo(0,0));
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
 if(process.env.INSFP_CAPTURES)await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-maquette-mobile.png`,fullPage:true});
 await page.getByLabel('Passerelle IPv4',{exact:true}).fill('192.0.2.2');await page.getByRole('button',{name:'Appliquer les réglages du PC'}).click();
 await page.getByRole('button',{name:'Tester depuis PC A'}).click();await expect(page.getByRole('status')).toContainText('Passerelle');
});
