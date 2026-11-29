import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { arcPath, clockLabel, escHtml } from '../view.js';

describe('escHtml', () => {
  test('escapes all five HTML-significant characters', () => {
    assert.equal(
      escHtml(`<a href="x" title='y'>&</a>`),
      '&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;',
    );
  });

  test('leaves ordinary text alone and stringifies non-strings', () => {
    assert.equal(escHtml('Mansion Alert — ✏'), 'Mansion Alert — ✏');
    assert.equal(escHtml(42), '42');
  });
});

describe('clockLabel', () => {
  test('reads name and progress, unescaped', () => {
    assert.equal(clockLabel({ name: 'A & B', filled: 3, segments: 8 }), 'A & B, 3 of 8 filled');
  });
});

describe('arcPath', () => {
  // Extract the numbers so the test checks geometry, not formatting.
  const nums = d => d.match(/-?\d+(\.\d+)?/g).map(Number);

  test('a quarter from 12 to 3 o’clock runs outer edge clockwise, inner edge back', () => {
    const d = arcPath(0, 90);
    assert.match(d, /^M.* A46 46 0 0 1 .* L.* A28 28 0 0 0 .* Z$/);
    // outer start at top (50,4), outer end at right (96,50), inner end (78,50), inner start (50,22)
    const [mx, my, , , , , , ex, ey, lx, ly, , , , , , ix, iy] = nums(d);
    assert.deepEqual([mx, my, ex, ey, lx, ly, ix, iy], [50, 4, 96, 50, 78, 50, 50, 22]);
  });

  test('sets the large-arc flag only for spans over 180°', () => {
    assert.match(arcPath(0, 180), / A46 46 0 0 1 /);
    assert.match(arcPath(0, 200), / A46 46 0 1 1 /);
  });

  test('rounds coordinates to three decimals', () => {
    for (const n of nums(arcPath(10, 47))) assert.equal(n, Math.round(n * 1000) / 1000);
  });
});
