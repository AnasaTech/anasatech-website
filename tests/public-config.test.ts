import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publicUrl, resolvePublicConfig } from '../src/lib/public-config';

test('production rejects loopback, insecure and malformed destinations', () => {
  for (const value of [
    'http://localhost:3000/signup',
    'https://127.0.0.1',
    'https://[::1]',
    'https://preview.localhost',
    'http://live.example.com',
    'javascript:alert(1)',
    '/signup',
    'https://user:password@example.com',
  ])
    assert.equal(publicUrl(value, 'https://safe.example.com', true), 'https://safe.example.com');
});
test('local development retains local URLs; valid staging and production overrides work', () => {
  assert.equal(
    publicUrl('http://localhost:3000/signup', 'https://safe.example.com', false),
    'http://localhost:3000/signup',
  );
  assert.equal(
    publicUrl('https://luxe-web-staging.anasatech.com/en/signup', 'https://safe.example.com', true),
    'https://luxe-web-staging.anasatech.com/en/signup',
  );
});
test('website canonicals use a clean origin and missing public settings have production defaults', () => {
  const config = resolvePublicConfig({ siteUrl: 'https://www.anasatech.com/path?query=1' }, true);
  assert.equal(config.siteUrl, 'https://www.anasatech.com');
  assert.equal(config.signUpUrl, 'https://luxeai.anasatech.com/en/signup');
  assert.equal(config.signInUrl, 'https://luxeai.anasatech.com/en/login');
});
