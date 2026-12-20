import {expect,test} from '@playwright/test';
import {complete,initial,prompt,run} from '../lib/ios-simulator';

test('le moteur isole les modes, le masque et les instantanés',()=>{
 let sim=initial(); const invoke=(cmd:string)=>{const result=run(sim,cmd);sim=result.state;return result.output;};
 expect(complete(sim,'en')).toBe('enable '); expect(invoke('hostname NON')).toMatch(/Invalid input/);
 invoke('en');invoke('conf t');invoke('vlan 10');invoke('name ETUDIANTS');invoke('exit');invoke('interface vlan 10');
 expect(prompt(sim)).toBe('Switch(config-if)#');expect(invoke('ip address 192.0.2.1 255.0.255.0')).toContain('invalide');
 invoke('ip address 192.0.2.1 255.255.255.0');invoke('no shut');invoke('end');invoke('wr');
 invoke('conf t');invoke('hostname SW-A');invoke('end');
 expect(invoke('show running-config')).toContain('hostname SW-A');expect(invoke('show startup-config')).toContain('hostname Switch');
 expect(invoke('show ip interface brief')).toContain('192.0.2.1');
});

test('terminal local sur mobile, Tab, aide, historique et réinitialisation',async({page})=>{
 await page.setViewportSize({width:390,height:850}); await page.goto('/simulateur');
 const field=page.getByRole('textbox',{name:'Commande IOS'});const go=async(text:string)=>{await field.fill(text);await field.press('Enter');};
 await field.fill('en');await field.press('Tab');await expect(field).toHaveValue('enable ');await field.press('Enter');
 await go('configure terminal');await go('hostname SW-BTS');await expect(page.locator('.sim-form label')).toHaveText('SW-BTS(config)#');
 await field.press('ArrowUp');await expect(field).toHaveValue('hostname SW-BTS');await field.press('ArrowDown');await expect(field).toHaveValue('');
 await page.getByRole('button',{name:'Aide ?'}).click();await expect(page.getByRole('log')).toContainText('line console 0');
 await go('commande-invalide');await expect(page.getByRole('log')).toContainText('Invalid input');
 await go('end');await go('show ip interface brief');await expect(page.getByRole('log')).toContainText('FastEthernet0/1');
 for(const width of [320,390,768]){await page.setViewportSize({width,height:850});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);}
 await page.setViewportSize({width:390,height:850});if(process.env.INSFP_CAPTURES) await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-simulateur-mobile.png`});
 await page.getByRole('button',{name:'Réinitialiser'}).click();await expect(page.locator('.sim-form label')).toHaveText('Switch>');
});
