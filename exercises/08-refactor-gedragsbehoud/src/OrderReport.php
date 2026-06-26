<?php

declare(strict_types=1);

namespace Workshop\Refactor;

/**
 * Builds a printable order summary (a "receipt") from a raw order array.
 *
 * This module WORKS: it is used in production and the output below is exactly
 * what downstream systems expect. It is, however, deliberately messy — one long
 * method, deep nesting, duplication, poor names and mixed responsibilities.
 *
 * EXERCISE: this whole class is the refactor target. The behaviour (the exact
 * returned string for any input) must NOT change. Lock it with the
 * characterization tests first, then refactor in small, reviewable steps.
 */
final class OrderReport
{
    /**
     * @param array{
     *     items?: array<int, array{n?: string, p?: float|int, q?: int, c?: string}>,
     *     customer?: array{type?: string, country?: string}
     * } $order
     */
    public function generate(array $order): string
    {
        // EXERCISE: long method with mixed responsibilities (parsing, pricing,
        // discounts, shipping, tax, points and formatting all at once).
        $out = '';
        $items = isset($order['items']) ? $order['items'] : [];
        $cust = isset($order['customer']) ? $order['customer'] : [];
        $type = isset($cust['type']) ? $cust['type'] : 'normal';
        $country = isset($cust['country']) ? $cust['country'] : 'BE';

        if (count($items) === 0) {
            return "ORDER SUMMARY\n-------------\nNo items.\n";
        }

        $out .= "ORDER SUMMARY\n";
        $out .= "-------------\n";

        $subtotal = 0.0;
        $lineCount = 0;
        foreach ($items as $it) {
            $name = isset($it['n']) ? $it['n'] : 'item';
            $price = isset($it['p']) ? (float) $it['p'] : 0.0;
            $qty = isset($it['q']) ? (int) $it['q'] : 1;
            $cat = isset($it['c']) ? $it['c'] : 'normal';

            // EXERCISE: per-line category discount with duplicated branches.
            $lineDiscount = 0.0;
            if ($cat === 'clearance') {
                $lineDiscount = 0.25;
            } else {
                if ($cat === 'sale') {
                    $lineDiscount = 0.10;
                } else {
                    $lineDiscount = 0.0;
                }
            }

            $line = $price * $qty;
            if ($lineDiscount > 0) {
                $line = $line - ($line * $lineDiscount);
            }
            $line = round($line, 2);

            $subtotal = $subtotal + $line;
            $lineCount = $lineCount + 1;

            $out .= $name . ' x' . $qty . ' = ' . number_format($line, 2) . "\n";
        }

        $subtotal = round($subtotal, 2);
        $out .= "Subtotal: " . number_format($subtotal, 2) . "\n";

        // EXERCISE: customer-type discount via nested ifs and magic numbers.
        $custDiscount = 0.0;
        if ($type === 'vip') {
            $custDiscount = 0.10;
        } else {
            if ($type === 'staff') {
                $custDiscount = 0.20;
            } else {
                $custDiscount = 0.0;
            }
        }

        $discounted = $subtotal;
        if ($custDiscount > 0) {
            $discounted = $subtotal - ($subtotal * $custDiscount);
            $discounted = round($discounted, 2);
            $out .= "Customer discount: -" . number_format(round($subtotal * $custDiscount, 2), 2) . "\n";
        }

        // EXERCISE: shipping rule duplicated per country with a magic threshold.
        $shipping = 0.0;
        if ($country === 'BE') {
            if ($discounted > 75) {
                $shipping = 0.0;
            } else {
                $shipping = 4.99;
            }
        } else {
            if ($discounted > 75) {
                $shipping = 0.0;
            } else {
                $shipping = 9.99;
            }
        }
        $out .= "Shipping: " . number_format($shipping, 2) . "\n";

        // EXERCISE: VAT computed on goods only, then added — magic 0.21 rate.
        $vat = round($discounted * 0.21, 2);
        $out .= "VAT (21%): " . number_format($vat, 2) . "\n";

        $total = round($discounted + $shipping + $vat, 2);
        $out .= "TOTAL: " . number_format($total, 2) . "\n";

        // EXERCISE: loyalty points; staff earns none. Floor of discounted goods.
        $points = 0;
        if ($type !== 'staff') {
            $points = (int) floor($discounted);
        }
        $out .= "Loyalty points earned: " . $points . "\n";

        return $out;
    }
}
