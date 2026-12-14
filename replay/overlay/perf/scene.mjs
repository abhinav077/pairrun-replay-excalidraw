// A large, fixed Excalidraw scene (2,000 elements) put into localStorage before
// the app loads, the way excalidraw.com keeps a user's drawing. Both sides get
// exactly the same scene: it comes from a seeded generator, not Math.random.

const COLUMNS = 50;
const ROWS = 40;
const CELL_W = 160;
const CELL_H = 120;
const VIEWPORT = { width: 1280, height: 720 }; // Playwright's default

function createScene() {
  // mulberry32, seed 42
  let seed = 42;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = (list) => list[Math.floor(random() * list.length)];
  const words = ['Idea', 'Draft', 'Review', 'Ship it', 'Backlog', 'Plan', 'API', 'Users'];
  const elements = [];
  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      const base = {
        id: `pairrun-${elements.length}`,
        x: column * CELL_W,
        y: row * CELL_H,
        width: 100,
        height: 70,
        angle: 0,
        strokeColor: pick(['#1e1e1e', '#e03131', '#2f9e44', '#1971c2', '#f08c00']),
        backgroundColor: pick(['transparent', '#ffc9c9', '#b2f2bb', '#a5d8ff', '#ffec99']),
        fillStyle: pick(['solid', 'hachure', 'cross-hatch']),
        strokeWidth: 2,
        strokeStyle: 'solid',
        roughness: 1,
        opacity: 100,
        groupIds: [],
        frameId: null,
        roundness: null,
        seed: Math.floor(random() * 2 ** 31),
        version: 1,
        versionNonce: 0,
        isDeleted: false,
        boundElements: null,
        updated: 1,
        link: null,
        locked: false,
      };
      const kind = random();
      if (kind < 0.35) {
        elements.push({ ...base, type: 'rectangle', roundness: { type: 3 } });
      } else if (kind < 0.5) {
        elements.push({ ...base, type: 'ellipse' });
      } else if (kind < 0.6) {
        elements.push({ ...base, type: 'diamond' });
      } else if (kind < 0.75) {
        const text = pick(words);
        elements.push({
          ...base,
          type: 'text',
          backgroundColor: 'transparent',
          width: text.length * 11,
          height: 25,
          text,
          originalText: text,
          fontSize: 20,
          fontFamily: 5,
          textAlign: 'left',
          verticalAlign: 'top',
          containerId: null,
          autoResize: true,
          lineHeight: 1.25,
        });
      } else if (kind < 0.9) {
        const arrow = kind < 0.85;
        elements.push({
          ...base,
          type: arrow ? 'arrow' : 'line',
          backgroundColor: 'transparent',
          points: [
            [0, 0],
            [50, random() * 70 - 35],
            [100, 70],
          ],
          lastCommittedPoint: null,
          startBinding: null,
          endBinding: null,
          startArrowhead: null,
          endArrowhead: arrow ? 'arrow' : null,
          elbowed: false,
        });
      } else {
        const points = Array.from({ length: 40 }, (_, i) => [i * 2.5, 35 + Math.sin(i / 3) * 30 * random()]);
        elements.push({
          ...base,
          type: 'freedraw',
          backgroundColor: 'transparent',
          points,
          pressures: [],
          simulatePressure: true,
          lastCommittedPoint: null,
        });
      }
    }
  }
  // The whole grid in view, centred.
  const zoom = 0.15;
  const appState = {
    zoom: { value: zoom },
    scrollX: (VIEWPORT.width / zoom - COLUMNS * CELL_W) / 2,
    scrollY: (VIEWPORT.height / zoom - ROWS * CELL_H) / 2,
  };
  return { elements: JSON.stringify(elements), appState: JSON.stringify(appState) };
}

const SCENE = createScene();

// Runs in the page before its own scripts, on every page load.
function installScene({ elements, appState }) {
  try {
    localStorage.setItem('excalidraw', elements);
    localStorage.setItem('excalidraw-state', appState);
  } catch {}
  // No service worker: its precaching would add downloads and CPU work at
  // random moments, and pairrun can't see requests that go through it.
  try {
    delete Navigator.prototype.serviceWorker;
  } catch {}
  // Notes when the static canvas first draws something (the scene is on
  // screen), then puts the canvas methods back.
  const proto = CanvasRenderingContext2D.prototype;
  const names = ['drawImage', 'fill', 'stroke', 'fillText'];
  const originals = names.map((name) => proto[name]);
  const restore = () => names.forEach((name, i) => (proto[name] = originals[i]));
  names.forEach((name, i) => {
    proto[name] = function (...args) {
      if (this.canvas && this.canvas.classList && this.canvas.classList.contains('static')) {
        window.__pairrunSceneDrawn = true;
        restore();
      }
      return originals[i].apply(this, args);
    };
  });
}

/** Puts the scene in place for every page load of this page. */
export async function useLargeScene(page) {
  await page.addInitScript(installScene, SCENE);
}

/** Opens the editor and waits until the scene is drawn and the UI is there. */
export async function openEditor(page, expect) {
  await page.goto('/');
  await page.waitForFunction(() => window.__pairrunSceneDrawn === true, undefined, { timeout: 30_000 });
  await expect(page.getByTestId('main-menu-trigger')).toBeVisible();
}
