import {expect,test} from '@playwright/test';
import {questionsFor,examQuestions,questionCount} from '../data/quiz';
import {labs} from '../data/labs';

test('22 fiches et dix questions avec correction par chapitre',()=>{
 expect(labs).toHaveLength(22);expect(new Set(labs.map(l=>l.id)).size).toBe(22);expect(questionCount).toBe(370);expect(examQuestions()).toHaveLength(19);
 for(let i=1;i<=37;i++){const set=questionsFor(i);expect(set).toHaveLength(10);expect(new Set(set.map(q=>q.id)).size).toBe(10);for(const item of set){expect(item.answer.length).toBeGreaterThan(0);if(item.options.length){expect(new Set(item.options).size).toBe(item.options.length);expect(item.options).toContain(item.answer);}}}
});

test('solution masquée, correction et historique du quiz',async({page})=>{
 await page.setViewportSize({width:390,height:850});await page.goto('/labs');
 await expect(page.locator('a.practice-card')).toHaveCount(22);
 await page.getByRole('link',{name:/Tracer les bornes/}).click();
 await expect(page.getByText(/Le bloc .64–.127/)).not.toBeVisible();
 await page.getByText('Voir la solution',{exact:true}).click();await expect(page.getByText(/Le bloc .64–.127/)).toBeVisible();
 if(process.env.INSFP_CAPTURES)await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-TP-IPv4-mobile.png`,fullPage:true});
 await page.goto('/quiz/introduction-reseaux');await expect(page.locator('fieldset')).toHaveCount(10);
 await page.locator('fieldset').first().getByLabel('Un routeur',{exact:true}).check();
 await page.getByRole('button',{name:'Corriger le quiz'}).click();await expect(page.getByText('Score : 1 / 10')).toBeVisible();
 await page.reload();await expect(page.getByText('Score : 1 / 10')).toBeVisible();await expect(page.getByRole('heading',{name:'Historique sur cet appareil'})).toBeVisible();
});

test('examen : attente, reprise à échéance et nouvelle tentative',async({page})=>{
 await page.setViewportSize({width:390,height:850});await page.clock.install({time:new Date('2026-01-01T12:00:00Z')});await page.goto('/examen');
 await expect(page.getByRole('timer')).toHaveCount(0);
 await page.getByRole('button',{name:'Commencer l’examen'}).click();await expect(page.getByRole('timer')).toBeVisible();
 await expect(page.locator('fieldset')).toHaveCount(19);
 if(process.env.INSFP_CAPTURES)await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-examen-mobile.png`});
 await page.clock.fastForward(20*60_000+500);await page.reload();await expect(page.getByText('Score : 0 / 19')).toBeVisible();
 await expect(page.getByRole('heading',{name:'Historique sur cet appareil'})).toBeVisible();
 await page.getByRole('button',{name:'Recommencer'}).click();await expect(page.getByRole('timer')).toBeVisible();
 await page.getByRole('button',{name:'Terminer et corriger'}).click();await expect(page.getByText('Score : 0 / 19')).toBeVisible();
});
