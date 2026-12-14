// Select everything in a 2,000-element drawing, move it, then undo the moves.
import { expect, test } from '@playwright/test';

import { openEditor, useLargeScene } from './scene.mjs';

const MOVES = 8;

test('select-move-undo', async ({ page }) => {
  await useLargeScene(page);
  await test.step('open the editor with a large drawing', async () => {
    await openEditor(page, expect);
  });
  await test.step('select all and move', async () => {
    await page.keyboard.press('Control+a');
    await expect(page.getByTestId('button-undo')).toBeVisible();
    for (let i = 0; i < MOVES; i++) await page.keyboard.press('Shift+ArrowRight');
    await expect(page.getByTestId('button-undo')).toBeEnabled();
  });
  await test.step('undo the moves', async () => {
    for (let i = 0; i < MOVES; i++) await page.keyboard.press('Control+z');
    await page.keyboard.press('Escape');
  });
});
