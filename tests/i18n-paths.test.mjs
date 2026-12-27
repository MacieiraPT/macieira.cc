import assert from 'node:assert/strict';
import { test } from 'node:test';
import { langFromPathname, localizePath, stripLangPrefix } from '../src/lib/i18n/paths.ts';

test('langFromPathname only matches a whole /pt segment', () => {
  assert.equal(langFromPathname('/pt'), 'pt');
  assert.equal(langFromPathname('/pt/work'), 'pt');
  assert.equal(langFromPathname('/'), 'en');
  assert.equal(langFromPathname('/ptolemy'), 'en');
});

test('localizePath round-trips between languages', () => {
  for (const [en, pt] of [
    ['/', '/pt'],
    ['/work', '/pt/work'],
    ['/work/emuhub', '/pt/work/emuhub'],
    ['/work#contact', '/pt/work#contact'],
  ]) {
    assert.equal(localizePath(en, 'pt'), pt);
    assert.equal(localizePath(pt, 'en'), en);
    assert.equal(localizePath(en, 'en'), en);
    assert.equal(localizePath(pt, 'pt'), pt);
  }
});

test('localized paths can never point at another origin', () => {
  const origin = 'https://macieira.cc';
  for (const path of ['/pt//example.com', '/pt///example.com/a', '//example.com', '///example.com']) {
    assert.match(stripLangPrefix(path), /^\/(?!\/)/);
    for (const lang of ['en', 'pt']) {
      assert.equal(new URL(localizePath(path, lang), origin).origin, origin, `${path} -> ${lang}`);
    }
  }
});
