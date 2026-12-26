import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { SPORTS } from './tester-validate.js';

const home = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const tester = readFileSync(new URL('./become-a-tester/index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('./style.css', import.meta.url), 'utf8');
const motion = readFileSync(new URL('./sporty-motion.js', import.meta.url), 'utf8');
const hero = readFileSync(new URL('./hero-3d.js', import.meta.url), 'utf8');

const DUPR = 'Official DUPR integration — rolling out soon for pickleball ratings &amp; match sync.';
const SPORT_NAMES = ['Volleyball', 'Basketball', 'Badminton', 'Pickleball'];

test('validation lists the four pilot sports', () => {
  assert.deepEqual(SPORTS, ['volleyball', 'basketball', 'badminton', 'pickleball']);
});

test('homepage names all four sports and keeps DUPR callouts closed', () => {
  for (const name of SPORT_NAMES) assert.match(home, new RegExp(name));
  assert.match(home, /id="dupr-hero"[^>]*hidden/);
  assert.match(home, /id="dupr-showcase"[^>]*hidden/);
  assert.match(home, new RegExp(DUPR));
  assert.match(home, /PICKLEBALL · DUPR/);
  assert.doesNotMatch(home, /session-join\.webp|venue-booking\.webp/);
  assert.match(home, /SanLaro in action/);
  assert.match(home, /Stylized illustration of SanLaro features/);
  assert.match(home, /Direct e-wallet \/ bank QR/);
  assert.match(home, /sporty-motion\.js/);
  assert.match(home, /classList\.add\("js"\)/);
  assert.match(home, /data-reveal/);
});

test('tester page includes pickleball, hidden DUPR notes, and the live form fields', () => {
  for (const name of SPORT_NAMES) assert.match(tester, new RegExp(name));
  assert.match(tester, /value="pickleball"/);
  assert.match(tester, /id="dupr-form"[^>]*hidden/);
  assert.match(tester, /id="dupr-tester"[^>]*hidden/);
  assert.match(tester, /SanLaro is how volleyball, basketball, badminton, and pickleball players/);
  assert.match(tester, /id="tester-form"/);
  assert.match(tester, /name="fax_number"/);
  assert.match(tester, /First 100 founding testers/);
  assert.match(tester, /sporty-motion\.js/);
});

test('pages stay wallet-neutral and keep brand lines', () => {
  for (const html of [home, tester]) {
    assert.match(html, /SanLaro/);
    assert.match(html, /Ano, Tara\?/);
    assert.doesNotMatch(html, /GCash|Maya/);
    assert.match(html, /Privacy Policy/);
  }
});

test('sporty CSS tokens, reduced motion, and no-JS reveal rules exist', () => {
  assert.match(css, /--lime-hi:\s*#BEF264/);
  assert.match(css, /--stadium-bg:/);
  assert.match(css, /--rim-glow:/);
  assert.match(css, /--sport-rail:/);
  assert.match(css, /--ease-spring:/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.js \[data-reveal\]/);
  assert.match(css, /\[hidden\]\{display:none!important\}/);
  assert.match(css, /\.how-tile--navy p\{color:var\(--on-dark-2\)\}/);
  assert.match(css, /\.how-side \.steps strong\{color:var\(--on-dark\)\}/);
  assert.match(css, /\.how-side \.steps p\{color:var\(--on-dark-2\)\}/);
});

test('motion and hero scripts pause cleanly and cover four sports', () => {
  assert.match(motion, /prefers-reduced-motion/);
  assert.match(motion, /IntersectionObserver/);
  assert.match(motion, /document\.hidden/);
  assert.match(motion, /hover: hover/);
  assert.match(hero, /drawPickleball/);
  assert.match(hero, /e < 4/);
  assert.match(hero, /devicePixelRatio \|\| 1, 2/);
});
