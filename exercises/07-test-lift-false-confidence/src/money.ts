/**
 * Small money utility module.
 *
 * It is used in a few places to round amounts and to split a bill between
 * people. It "works" for the everyday cases the team has tried so far, and the
 * accompanying tests are green.
 *
 * EXERCISE: deze module bevat minstens één latente randgeval-bug. De
 * meegeleverde tests staan groen maar zijn bewust zwak en vangen die niet.
 * Jouw taak is niet om hier blind een fix in te tikken, maar om — met hulp van
 * AI — betekenisvolle edge-case tests toe te voegen die het echte gedrag
 * vastpinnen. Verifieer daarna met `MUTATIONS.md`.
 */

/**
 * Round a monetary amount (in euros) to whole cents.
 *
 * @param amount amount in euros, e.g. 19.99
 * @returns the amount rounded to two decimals
 */
export function roundToCents(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Convert an amount in euros to whole cents.
 *
 * @param amount amount in euros, e.g. 19.99
 * @returns the amount expressed in whole cents, e.g. 1999
 */
export function toCents(amount: number): number {
  return Math.round(amount * 100);
}

/**
 * Split a total (in whole cents) evenly across `parts` people.
 *
 * @param totalCents total amount in whole cents
 * @param parts number of people to split across (>= 1)
 * @returns an array of `parts` amounts, in whole cents
 */
export function splitEvenly(totalCents: number, parts: number): number[] {
  const share = Math.floor(totalCents / parts);
  return new Array(parts).fill(share);
}

/**
 * Apply a percentage discount to an amount in whole cents.
 *
 * @param amountCents amount in whole cents
 * @param percent discount percentage, e.g. 10 for 10%
 * @returns the discounted amount in whole cents
 */
export function applyDiscount(amountCents: number, percent: number): number {
  return Math.round(amountCents - (amountCents * percent) / 100);
}
