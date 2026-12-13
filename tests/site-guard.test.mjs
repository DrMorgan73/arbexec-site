/**
 * ARBEXEC public-site guard (CURA6 website standard, DrMorgan
 * Dec 13 2026): short equal pages per section, no long pages,
 * no repetition (a fact lives on one page, others link), every
 * button/link wired (no dead href="#", every internal target
 * exists), desktop+mobile (viewport + responsive CSS), EN/ES
 * parity for every data-i18n key.
 *
 * Honesty pins carried in this build: 29 engines + the
 * bulletproof five named, synthetic data labeled, zero filed
 * cases, "IEC prepares and qualifies. IEC does not file.",
 * January 15, 2027 Gateway date, and NO pricing anywhere
 * (approved visibility: none — flag, never add silently).
 *
 * Run: node --test tests/site-guard.test.mjs
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGES = [
  'index.html', 'workflow.html', 'capture.html', 'engines.html', 'why.html',
  'pilot.html', 'rules.html', 'for-providers.html', 'demo.html', 'contact.html',
];
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const html = Object.fromEntries(PAGES.map((p) => [p, read(p)]));
const siteJs = read('site.js');
const styles = read('styles.css');

function visibleText(page) {
  return html[page]
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&copy;/g, '©')
    .replace(/\s+/g, ' ').trim();
}

describe('short equal pages, no long page', () => {
  it('every public page exists and stays short', () => {
    for (const p of PAGES) {
      const bytes = Buffer.byteLength(html[p]);
      assert.ok(bytes < 12000, `${p} is ${bytes} bytes — split it, do not grow it`);
      assert.ok(bytes > 3000, `${p} is suspiciously empty (${bytes} bytes)`);
    }
  });

  it('index is a doorway, not the whole site', () => {
    const text = visibleText('index.html');
    assert.ok(!text.includes('Cohort sweep'), 'capture content belongs on capture.html');
    assert.ok(!text.includes('Cooling-off'), 'rules content belongs on rules.html');
  });
});

describe('every button and link wired', () => {
  it('no dead href="#" and no stale index.html# anchors', () => {
    for (const p of [...PAGES, '404.html']) {
      const text = read(p);
      assert.ok(!/href="#"/.test(text), `${p} has href="#"`);
      assert.ok(!/href="index\.html#/.test(text), `${p} links to a retired index anchor`);
    }
  });

  it('every internal link target exists; anchors resolve', () => {
    for (const p of PAGES) {
      for (const m of html[p].matchAll(/href="([^"]+)"/g)) {
        const href = m[1];
        if (/^(https?:|mailto:|tel:)/.test(href)) continue;
        const [file, anchor] = href.split('#');
        const target = file || p;
        assert.ok(fs.existsSync(path.join(ROOT, target)), `${p} -> ${href} missing`);
        if (anchor) {
          assert.ok(read(target).includes(`id="${anchor}"`), `${p} -> ${href} anchor missing`);
        }
      }
    }
  });

  it('language buttons are wired in site.js', () => {
    assert.match(siteJs, /querySelectorAll\("\.lang-toggle button"\)/);
    assert.match(siteJs, /addEventListener\("click"/);
    for (const p of PAGES) {
      assert.match(html[p], /data-lang="en"/, p);
      assert.match(html[p], /data-lang="es"/, p);
    }
  });

  it('sign-in and CNDA routes are the real ones on every page', () => {
    for (const p of PAGES) {
      assert.ok(html[p].includes('https://app.arbexec.com/portal/signin'), p);
    }
    assert.ok(html['demo.html'].includes('https://iecincglobal.com/cnda.html?origin=arbexec'));
    assert.ok(html['contact.html'].includes('mailto:info@iecincglobal.com'));
  });
});

describe('no repetition: a fact lives on one page', () => {
  it('no long paragraph repeats across pages', () => {
    const seen = new Map();
    for (const p of PAGES) {
      const paras = [...html[p].matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)]
        .map((m) => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
        .filter((t) => t.length > 140);
      for (const para of paras) {
        assert.ok(!seen.has(para), `paragraph repeats on ${seen.get(para)} and ${p}: ${para.slice(0, 80)}…`);
        seen.set(para, p);
      }
    }
  });

  it('canonical facts sit on their one page', () => {
    assert.ok(visibleText('pilot.html').includes('Zero filed cases to date'));
    assert.ok(visibleText('pilot.html').includes('January 15, 2027'));
    for (const p of PAGES.filter((x) => x !== 'pilot.html')) {
      assert.ok(!visibleText(p).includes('Zero filed cases'), `${p} repeats pilot status`);
      assert.ok(!visibleText(p).includes('January 15, 2027'), `${p} repeats Gateway date`);
    }
    assert.ok(visibleText('engines.html').includes('29 named engines'));
  });
});

describe('honesty pins', () => {
  it('exact does-not-file line on the home page', () => {
    assert.ok(visibleText('index.html').includes('IEC prepares and qualifies. IEC does not file.'));
  });

  it('synthetic data is labeled where a case is shown', () => {
    assert.ok(visibleText('index.html').includes('Illustrative case view with synthetic data'));
    assert.ok(visibleText('demo.html').includes('guided, with synthetic data'));
    assert.ok(visibleText('pilot.html').includes('Synthetic data only in this phase'));
  });

  it('the bulletproof five are named on engines.html', () => {
    const text = visibleText('engines.html');
    for (const name of [
      'QPA verification (A13)', 'Offer-amount optimization (A14)',
      'Payer-behavior scoring (A15)', 'Duplicate detection (A16)',
      'Denial-pattern mining (A17)',
    ]) assert.ok(text.includes(name), name);
    assert.ok(text.includes('7 member algorithms'));
  });

  it('no pricing, fees, or percentage-of-recovery anywhere', () => {
    for (const p of PAGES) {
      const text = visibleText(p);
      assert.ok(!/\$\s?\d/.test(text), `${p} shows a dollar figure`);
      assert.ok(!/pricing|per-case fee|percentage of (the )?recovery/i.test(text), `${p} mentions pricing`);
    }
  });

  it('no public demo / demo login claim', () => {
    assert.ok(visibleText('demo.html').includes('There is no public demo and no demo login'));
  });
});

describe('EN/ES parity + mobile', () => {
  it('every data-i18n key has a Spanish string (page or shared)', () => {
    for (const p of PAGES) {
      const keys = [...html[p].matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
      for (const key of new Set(keys)) {
        assert.ok(
          html[p].includes(`"${key}":`) || siteJs.includes(`"${key}":`),
          `${p}: no ES for ${key}`,
        );
      }
    }
  });

  it('viewport + responsive breakpoints on every page', () => {
    for (const p of PAGES) assert.match(html[p], /name="viewport" content="width=device-width, initial-scale=1"/, p);
    assert.match(styles, /@media \(max-width: 900px\)/);
    assert.match(styles, /@media \(max-width: 620px\)/);
  });

  it('logo on every page (branding standard)', () => {
    for (const p of PAGES) assert.ok(html[p].includes('assets/logo.webp'), p);
  });
});
