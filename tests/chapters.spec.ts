import { expect, test } from '@playwright/test';
import { chapters, chapterCommandCount } from '../data/chapters';

test('cohérence du catalogue, des sections et des identifiants de commandes',async ({page})=>{
  const published=chapters.filter(c=>c.content);
  const ids=published.flatMap(c=>c.content?.commands.map(cmd=>cmd.id)??[]);
  expect(new Set(ids).size).toBe(ids.length);
  expect(new Set(chapters.map(c=>c.slug)).size).toBe(37);
  console.log(`${published.length} chapitres publiés, ${chapterCommandCount} commandes distinctes.`);
  for(const chapter of published){
    const response=await page.goto(`/chapitre/${chapter.slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading',{level:1})).toHaveText(chapter.title);
    await expect(page.locator('.accordion-item')).toHaveCount(7);
    await expect(page.locator('.refs a')).not.toHaveCount(0);
    await expect(page.locator('.sig-name')).toHaveText('BAKOURI Lamine');
  }
  if(chapters[36].content){
    expect(published).toHaveLength(37);
    await page.setViewportSize({width:390,height:850}); await page.goto('/chapitre/projet-final');
    await page.getByRole('button',{name:/Vérification/}).click();
    await expect(page.getByText(/Matérialisez une matrice/)).toBeVisible();
    if(process.env.INSFP_CAPTURES) await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-projet-BTS-mobile.png`,fullPage:true});
  }
  if(chapters[10].content){
    await page.setViewportSize({width:1440,height:1000});
    await page.goto('/chapitre/trunk');
    await page.getByRole('button',{name:/Commandes IOS/}).click();
    await expect(page.getByRole('button',{name:'Copier (Commande IOS) : switchport mode trunk',exact:true})).toBeVisible();
    if(process.env.INSFP_CAPTURES){await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-trunk-bureau.png`});}
  }
  if(chapters[2].content){
    await page.setViewportSize({width:390,height:850});
    await page.goto('/chapitre/ipv4-sous-reseaux');
    await page.getByRole('button',{name:/Schéma ou topologie/}).click();
    await expect(page.getByText('192.0.2.65 à .126')).toBeVisible();
    if(process.env.INSFP_CAPTURES) await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-chapitre-IPv4-mobile.png`,fullPage:true});
  }
});
