// Cold load of the editor with a 2,000-element drawing saved in the browser.
import { expect, test } from '@playwright/test';

import { openEditor, useLargeScene } from './scene.mjs';

test('large-scene', async ({ page }) => {
  await useLargeScene(page);
  await test.step('open the editor with a large drawing', async () => {
    await openEditor(page, expect);
  });
});
