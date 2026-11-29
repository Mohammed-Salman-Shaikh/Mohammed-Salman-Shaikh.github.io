const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');

test('skills-viewport should be hidden on small screens', () => {
  const css = fs.readFileSync('style.css', 'utf8');
  // Check for the specific media query that hides the viewport
  const match = css.match(/@media\s*\(max-width:\s*999px\)\s*\{\s*\.skills-viewport\s*\{\s*display:\s*none;\s*\}\s*\}/);
  assert.ok(match, 'CSS should hide .skills-viewport on screens < 1000px');
});