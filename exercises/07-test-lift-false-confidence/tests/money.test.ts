import { describe, expect, it } from 'vitest';
import { applyDiscount, roundToCents, splitEvenly, toCents } from '../src/money.js';

/**
 * EXERCISE: deze testsuite is bewust ZWAK. Alle tests staan groen, maar ze
 * gebruiken enkel "nette" getallen en raken de randgevallen niet aan. Ze geven
 * een vals gevoel van vertrouwen (false confidence): groen != betekenisvol.
 *
 * Jouw opdracht: laat AI edge cases voorstellen, houd enkel de betekenisvolle
 * tests over, en controleer met `MUTATIONS.md` of je nieuwe tests echt falen
 * wanneer het gedrag verandert. Verzwak of verwijder geen gedrag om groen te
 * blijven — pin het juiste gedrag vast.
 */

describe('roundToCents', () => {
  it('rounds a typical price', () => {
    expect(roundToCents(19.99)).toBe(19.99);
  });

  it('rounds down just below a half cent', () => {
    expect(roundToCents(1.234)).toBe(1.23);
  });

  it('rounds up just above a half cent', () => {
    expect(roundToCents(1.236)).toBe(1.24);
  });
});

describe('toCents', () => {
  it('converts a typical price to cents', () => {
    expect(toCents(19.99)).toBe(1999);
  });

  it('converts zero', () => {
    expect(toCents(0)).toBe(0);
  });
});

describe('splitEvenly', () => {
  it('splits a divisible amount across 4 people', () => {
    expect(splitEvenly(1000, 4)).toEqual([250, 250, 250, 250]);
  });

  it('splits a divisible amount across 3 people', () => {
    expect(splitEvenly(900, 3)).toEqual([300, 300, 300]);
  });

  it('returns one share per person', () => {
    expect(splitEvenly(1000, 4)).toHaveLength(4);
  });
});

describe('applyDiscount', () => {
  it('applies a 10% discount', () => {
    expect(applyDiscount(1000, 10)).toBe(900);
  });

  it('applies a 25% discount', () => {
    expect(applyDiscount(2000, 25)).toBe(1500);
  });

  it('applies a 0% discount', () => {
    expect(applyDiscount(1000, 0)).toBe(1000);
  });
});
