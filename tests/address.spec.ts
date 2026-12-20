import {expect,test} from '@playwright/test';
import {compressIPv6,convertNumber,formatIPv4,ipv4Block,parseIPv4,vlsm} from '../lib/ip';

test('bornes, adresses particulières et entrées invalides',()=>{
 const b=ipv4Block(parseIPv4('192.0.2.70'),26);expect(formatIPv4(b.network)).toBe('192.0.2.64');expect(formatIPv4(b.last)).toBe('192.0.2.127');expect(b.hosts).toBe(62);
 expect(ipv4Block(0,0).hosts).toBe(4294967294);expect(ipv4Block(0,31).hosts).toBe(2);expect(ipv4Block(0,32).hosts).toBe(1);
 expect(vlsm('192.0.2.0/24','2,60,12,28').allocations.map(x=>`${formatIPv4(x.network)}/${x.prefix}`)).toEqual(['192.0.2.0/26','192.0.2.64/27','192.0.2.96/28','192.0.2.112/30']);
 expect(()=>vlsm('192.0.2.0/30','2,2')).toThrow();expect(()=>parseIPv4('192.0.2.256')).toThrow();
 expect(compressIPv6('2001:0db8:0:0:1:0:0:1').compressed).toBe('2001:db8::1:0:0:1');expect(compressIPv6('::ffff:192.0.2.7').compressed).toBe('::ffff:192.0.2.7');expect(compressIPv6('::').expanded).toBe('0000:0000:0000:0000:0000:0000:0000:0000');expect(()=>compressIPv6('1::2::3')).toThrow();
 expect(convertNumber('FFFFFFFFFFFFFFFF',16).decimal).toBe('18446744073709551615');expect(()=>convertNumber('18446744073709551616',10)).toThrow();
});

test('cinq outils accessibles sur mobile',async({page})=>{
 await page.setViewportSize({width:390,height:850});await page.goto('/outils');const calc=page.getByRole('button',{name:'Calculer',exact:true});await calc.click();await expect(page.getByText('192.0.2.127',{exact:true})).toBeVisible();
 if(process.env.INSFP_CAPTURES)await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-outils-mobile.png`});
 await page.getByLabel('IPv4 et préfixe ou masque').fill('0.0.0.0/33');await calc.click();await expect(page.locator('p[role=alert]')).toContainText('préfixe');
 await page.getByRole('button',{name:'VLSM',exact:true}).click();await calc.click();await expect(page.getByText('192.0.2.112/30',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Wildcard ACL'}).click();await calc.click();await expect(page.getByText('Correspond',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Convertisseur',exact:true}).click();await calc.click();await expect(page.getByText('11000000',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Abréviation IPv6'}).click();await calc.click();await expect(page.getByText('2001:db8::2:1',{exact:true})).toBeVisible();
 for(const width of [320,390,768]){await page.setViewportSize({width,height:850});expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);}
});
