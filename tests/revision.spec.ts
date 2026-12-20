import {expect,test} from '@playwright/test';

test('recherche clavier, filtres, résultat de commande et favoris',async({page})=>{
 await page.goto('/');await page.keyboard.press('Control+k');const dialog=page.getByRole('dialog',{name:'Rechercher'});await expect(dialog).toBeVisible();
 await dialog.getByLabel('Mot-clé').fill('show ip ospf neighbor');await dialog.getByLabel('Niveau',{exact:true}).selectOption('avancé');await dialog.getByLabel('Équipement',{exact:true}).selectOption('Routeur');await dialog.getByLabel('Protocole',{exact:true}).selectOption('ospf');
 const result=dialog.getByRole('link',{name:/^show ip ospf neighbor OSPF/});await expect(result).toBeVisible();
 if(process.env.INSFP_CAPTURES)await page.screenshot({path:`${process.env.INSFP_CAPTURES}/INSFP-recherche-bureau.png`});
 await result.click();await expect(page).toHaveURL(/chapitre\/ospf#commandes/);await expect(page.getByRole('button',{name:/Commandes IOS/})).toHaveAttribute('aria-expanded','true');
 await page.getByRole('button',{name:'Ajouter aux favoris'}).click();await page.getByRole('button',{name:'Marquer comme terminé'}).click();
 await page.goto('/favoris');await expect(page.getByRole('link',{name:/OSPF/})).toBeVisible();
 await page.goto('/progression');await expect(page.getByText('Premier chapitre : obtenu')).toBeVisible();await expect(page.getByText(/Série : 1 jour/)).toBeVisible();
 await page.keyboard.press('Control+k');await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:'Rechercher (Ctrl+K)'})).toBeFocused();
});
