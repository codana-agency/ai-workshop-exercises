/**
 * Domain types for the pricing/discount calculator.
 *
 * All monetary amounts are expressed in whole cents (integers) to avoid
 * floating-point rounding surprises at the type level. Rounding rules for
 * derived amounts (e.g. percentage discounts) are part of the behaviour you
 * still have to specify and implement.
 */

export type CustomerTier = 'standard' | 'member' | 'vip';

export interface LineItem {
  /** Price of a single unit, in whole cents. */
  unitPriceCents: number;
  /** Number of units ordered. */
  quantity: number;
}

export interface PricingInput {
  items: LineItem[];
  tier: CustomerTier;
  /** Optional promo code. Matching is part of the behaviour you specify. */
  promoCode?: string;
}

export interface PricingResult {
  /** Sum of all line items before any discount, in cents. */
  subtotalCents: number;
  /** Total discount applied, in cents. */
  discountCents: number;
  /** Amount the customer pays, in cents. */
  totalCents: number;
}
