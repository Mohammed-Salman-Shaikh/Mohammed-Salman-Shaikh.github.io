const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');

// Pull snowSeason() out of the inline script so the date window can be tested.
const html = fs.readFileSync('index.html', 'utf8');
const src = html.match(/function snowSeason\(d\) \{[\s\S]*?\n    \}/);
const snowSeason = new Function(src[0] + '; return snowSeason;')();

test('snow falls from 1 December to 1 January', () => {
  assert.ok(snowSeason(new Date(2026, 11, 1)));
  assert.ok(snowSeason(new Date(2026, 11, 23)));
  assert.ok(snowSeason(new Date(2026, 11, 31, 23, 59)));
  assert.ok(snowSeason(new Date(2027, 0, 1, 23, 59)));
});

test('no snow for the rest of the year', () => {
  assert.ok(!snowSeason(new Date(2026, 10, 30, 23, 59)));
  assert.ok(!snowSeason(new Date(2027, 0, 2)));
  assert.ok(!snowSeason(new Date(2027, 5, 15)));
});

test('snow canvas never blocks clicks and the toggle starts hidden', () => {
  assert.match(html, /<canvas id="snow" hidden[^>]*pointer-events:none/);
  assert.match(html, /<button id="snow-toggle"[^>]* hidden /);
});
