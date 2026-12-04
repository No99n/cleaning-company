import test from 'node:test';
import assert from 'node:assert/strict';
import { site } from '../src/config/site.js';
import { calculateEstimate } from '../src/utils/pricing.js';

const baseOrder = {
  serviceId: 'regular',
  area: 60,
  rooms: 2,
  bathrooms: 1,
  property: 'apartment',
  frequency: 'once',
  urgency: 'normal',
  extras: [],
};

test('calculates a one-time standard cleaning order', () => {
  const result = calculateEstimate(baseOrder, site);
  assert.equal(result.total, 3400);
  assert.equal(result.low, 2992);
  assert.ok(Math.abs(result.high - 3808) < 0.000001);
  assert.ok(Number.isFinite(result.workHours));
});

test('applies frequency discount and extra services', () => {
  const result = calculateEstimate({
    ...baseOrder,
    frequency: 'weekly',
    extras: ['oven'],
  }, site);

  assert.equal(result.base, 3400);
  assert.equal(result.extrasTotal, 500);
  assert.equal(result.discount, 585);
  assert.equal(result.total, 3315);
});

test('adds urgent fee after discount', () => {
  const result = calculateEstimate({ ...baseOrder, urgency: 'urgent' }, site);
  assert.equal(result.urgentCharge, 850);
  assert.equal(result.total, 4250);
});

test('does not return NaN when an unknown service or extra is provided', () => {
  const result = calculateEstimate({
    ...baseOrder,
    serviceId: 'unknown-service',
    extras: ['unknown-extra'],
  }, site);

  assert.ok(Number.isFinite(result.total));
  assert.ok(Number.isFinite(result.low));
  assert.ok(Number.isFinite(result.high));
});
