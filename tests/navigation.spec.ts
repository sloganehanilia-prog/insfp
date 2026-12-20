import { expect, test } from '@playwright/test';
import { chapters } from '../data/chapters';

test('accueil, navigation et thèmes avec préférence persistante', async ({page})=>{
 await page.setViewportSize({width:1440,height:960}); await page.goto('/');
 await expect(page.getByRole('heading',{name:'Cisco de A à Z.'})).toBeVisible();
 await expect(page.getByRole('contentinfo').getByText('by BAKOURI Lamine')).toHaveCount(1);
 await expect(page.locator('.sig-text')).toHaveCSS('animation-name','none');
 await page.getByRole('button',{name:'Changer le thème clair ou sombre'}).click();
 await expect(page.locator('html')).toHaveAttribute('data-theme','light'); await page.reload();
 await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 await page.getByRole('button',{name:'Changer le thème clair ou sombre'}).click();
 await page.getByRole('button',{name:'Réduire le menu latéral'}).click();
 await expect(page.getByRole('button',{name:'Déplier le menu latéral'})).toBeVisible();
 await page.getByRole('button',{name:'Déplier le menu latéral'}).click();
 if (process.env.INSFP_CAPTURES) await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-accueil-bureau.png`,fullPage:true});
 await page.getByRole('link',{name:'Commencer le parcours'}).click(); await expect(page.getByRole('heading',{name:'Parcours d’étude'})).toBeVisible();
 const links=page.locator('a.chapter-row'); await expect(links).toHaveCount(37);
 await expect(page.getByRole('contentinfo').locator('.sig-name')).toHaveText('BAKOURI Lamine');
 const pending=chapters.find(c=>!c.content);
 if(pending){await page.locator(`a.chapter-row[href="/chapitre/${pending.slug}"]`).click(); await expect(page.getByText(/Le cours n’est pas encore publié/)).toBeVisible();}
 const result = await page.goto('/chapitre/nexiste-pas'); expect(result?.status()).toBe(404);
 await expect(page.getByRole('heading',{name:'Page introuvable'})).toBeVisible();
});

test('mobile, lecture, presse-papiers et progression',async ({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);
 await page.setViewportSize({width:390,height:850}); await page.goto('/');
 await page.getByRole('button',{name:'Ouvrir le menu'}).click();
 await page.getByRole('navigation',{name:'Navigation mobile'}).getByText('Parcours').click();
 await page.getByRole('link',{name:/Cisco IOS et modes CLI/}).click();
 await expect(page.getByRole('heading',{name:'Cisco IOS et modes CLI',exact:true})).toBeVisible();
 await page.getByRole('button',{name:/Commandes IOS/}).click();
 await page.getByRole('button',{name:'Copier (Commande IOS) : enable',exact:true}).click();
 await expect(page.getByText('Commande copiée.')).toHaveCount(1);
 expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe('enable');
 await page.getByRole('button',{name:'Tout fermer'}).click();
 await expect(page.locator('.accordion-item button[aria-expanded="true"]')).toHaveCount(0);
 await page.getByRole('button',{name:'Tout ouvrir'}).click();
 await expect(page.locator('.accordion-item button[aria-expanded="true"]')).toHaveCount(7);
 await page.getByRole('button',{name:'Tout fermer'}).click();
 await page.getByRole('button',{name:'Marquer comme terminé'}).click();
 await page.getByRole('button',{name:'Ajouter aux favoris'}).click();
 await page.reload(); await expect(page.getByRole('button',{name:'Terminé',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.getByRole('button',{name:'Dans les favoris'})).toHaveAttribute('aria-pressed','true');
 if (process.env.INSFP_CAPTURES) await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-chapitre-mobile.png`,fullPage:true});
 await page.goto('/parcours'); await expect(page.getByRole('progressbar',{name:'Progression Débutant',exact:true})).toHaveAttribute('value','1');
 await page.goto('/'); await expect(page.getByRole('link',{name:'Reprendre mon étude'})).toHaveAttribute('href','/chapitre/modes-cli');
 for(const width of [320,390,768]){await page.setViewportSize({width,height:800});for(const path of ['/','/parcours','/chapitre/modes-cli']){await page.goto(path);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);}}
});
