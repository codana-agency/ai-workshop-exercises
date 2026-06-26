import { describe, expect, it } from 'vitest';
import { calculatePrice } from '../src/pricing.js';
import type { PricingInput } from '../src/types.js';

/**
 * Acceptance harness for the pricing/discount calculator.
 *
 * These tests encode the desired end behaviour and are RED on purpose: the
 * feature throws "not implemented". They are the safety net, not your spec.
 *
 * Workflow for this exercise:
 *   1. Write SPEC.md (doel/scope/gedrag/randgevallen/constraints/acceptance).
 *   2. Let the AI find gaps/ambiguities in your spec.
 *   3. Implement src/pricing.ts until every test below is green.
 *
 * Do not weaken or delete these tests to make them pass.
 */

const order = (overrides: Partial<PricingInput> = {}): PricingInput => ({
  items: [
    { unitPriceCents: 1000, quantity: 2 },
    { unitPriceCents: 550, quantity: 1 },
  ],
  tier: 'standard',
  ...overrides,
});

describe('calculatePrice — subtotal', () => {
  it('sums unit price times quantity across all line items', () => {
    const result = calculatePrice(order());
    expect(result.subtotalCents).toBe(2550);
  });

  it('returns all zeros for an empty order', () => {
    const result = calculatePrice(order({ items: [] }));
    expect(result).toEqual({ subtotalCents: 0, discountCents: 0, totalCents: 0 });
  });

  it('applies no discount for a standard tier without promo code', () => {
    const result = calculatePrice(order());
    expect(result.discountCents).toBe(0);
    expect(result.totalCents).toBe(2550);
  });
});

describe('calculatePrice — tier discounts', () => {
  it('gives members 5% off the subtotal (half-up rounding to the nearest cent)', () => {
    // 5% of 2550 = 127.5 -> rounds half-up to 128.
    const result = calculatePrice(order({ tier: 'member' }));
    expect(result.discountCents).toBe(128);
    expect(result.totalCents).toBe(2422);
  });

  it('gives VIPs 10% off the subtotal', () => {
    const result = calculatePrice(order({ tier: 'vip' }));
    expect(result.discountCents).toBe(255);
    expect(result.totalCents).toBe(2295);
  });
});

describe('calculatePrice — promo codes', () => {
  it('applies a 10% WELCOME10 promo to a standard order', () => {
    const result = calculatePrice(order({ promoCode: 'WELCOME10' }));
    expect(result.discountCents).toBe(255);
    expect(result.totalCents).toBe(2295);
  });

  it('matches promo codes case-insensitively', () => {
    const result = calculatePrice(order({ promoCode: 'welcome10' }));
    expect(result.discountCents).toBe(255);
  });

  it('ignores an unknown promo code without throwing', () => {
    const result = calculatePrice(order({ promoCode: 'DOES-NOT-EXIST' }));
    expect(result.discountCents).toBe(0);
    expect(result.totalCents).toBe(2550);
  });

  it('caps the combined tier + promo discount at 15% of the subtotal', () => {
    // VIP (10%) + WELCOME10 (10%) would be 20%, but is capped at 15%.
    // 15% of 2550 = 382.5 -> rounds half-up to 383.
    const result = calculatePrice(order({ tier: 'vip', promoCode: 'WELCOME10' }));
    expect(result.discountCents).toBe(383);
    expect(result.totalCents).toBe(2167);
  });
});

describe('calculatePrice — input validation', () => {
  it('rejects a non-positive quantity', () => {
    expect(() => calculatePrice(order({ items: [{ unitPriceCents: 1000, quantity: 0 }] }))).toThrow(
      RangeError,
    );
  });

  it('rejects a negative unit price', () => {
    expect(() =>
      calculatePrice(order({ items: [{ unitPriceCents: -1, quantity: 1 }] })),
    ).toThrow(RangeError);
  });

  it('rejects a non-integer quantity', () => {
    expect(() =>
      calculatePrice(order({ items: [{ unitPriceCents: 1000, quantity: 1.5 }] })),
    ).toThrow(RangeError);
  });
});
