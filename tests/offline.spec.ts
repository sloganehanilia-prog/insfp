import {expect,test} from '@playwright/test';

test('manifest, image sociale et cache hors ligne borné aux pages visitées',async({page,context,request})=>{
 const manifest=await request.get('/manifest.webmanifest');expect(manifest.ok()).toBe(true);const options=await manifest.json();expect(options.display).toBe('standalone');expect(options.icons).toHaveLength(2);
 const image=await request.get('/opengraph-image');expect(image.headers()['content-type']).toContain('image/png');
 await page.goto('/');await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
 await page.goto('/chapitre/modes-cli');await expect(page.getByRole('heading',{level:1})).toHaveText('Cisco IOS et modes CLI');
 await context.setOffline(true);await page.reload();await expect(page.getByRole('heading',{level:1})).toHaveText('Cisco IOS et modes CLI');
 await page.goto('/chapitre/projet-final');await expect(page.getByRole('heading',{level:1})).toHaveText('Vous êtes hors ligne');
});
