import test from 'node:test';
import assert from 'node:assert/strict';
import { createWhatsAppUrl } from '../src/utils/whatsapp.js';

test('encodes a WhatsApp message and keeps line breaks', () => {
  const message = 'Здравствуйте!\nУслуга: Генеральная уборка';
  const url = createWhatsAppUrl('996700123456', message);
  const parsed = new URL(url);

  assert.equal(parsed.origin, 'https://wa.me');
  assert.equal(parsed.pathname, '/996700123456');
  assert.equal(parsed.searchParams.get('text'), message);
});
