// Pan and zoom around a 2,000-element drawing, then open the main menu and the library.
import { expect, test } from '@playwright/test';

import { openEditor, useLargeScene } from './scene.mjs';

test('pan-zoom-menu', async ({ page }) => {
  await useLargeScene(page);
  await test.step('open the editor with a large drawing', async () => {
    await openEditor(page, expect);
  });
  await test.step('pan and zoom', async () => {
    await page.mouse.move(640, 400);
    for (let i = 0; i < 10; i++) await page.mouse.wheel(0, 60); // pan down
    await page.keyboard.down('Control');
    for (let i = 0; i < 10; i++) await page.mouse.wheel(0, -20); // zoom in
    await page.keyboard.up('Control');
    for (let i = 0; i < 10; i++) await page.mouse.wheel(60, 0); // pan right
  });
  await test.step('open the main menu', async () => {
    await page.getByTestId('main-menu-trigger').click();
    await expect(page.getByTestId('help-menu-item')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('help-menu-item')).toBeHidden();
  });
  await test.step('open the library', async () => {
    await page.locator('.default-sidebar-trigger').first().click();
    await expect(page.locator('.layer-ui__library').first()).toBeVisible();
  });
});
