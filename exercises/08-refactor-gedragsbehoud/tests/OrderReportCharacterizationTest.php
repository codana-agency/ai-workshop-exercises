<?php

declare(strict_types=1);

namespace Workshop\Refactor\Tests;

use PHPUnit\Framework\TestCase;
use Workshop\Refactor\OrderReport;

/**
 * Characterization tests: they capture the CURRENT behaviour of
 * {@see OrderReport}, including its quirks, so any refactor can be verified to
 * preserve behaviour.
 *
 * These tests are GREEN against the unrefactored code. Keep them green at every
 * step. Do NOT "fix" surprising values here — if you believe behaviour should
 * change, that is a separate decision to be agreed and documented, not part of
 * a behaviour-preserving refactor.
 */
final class OrderReportCharacterizationTest extends TestCase
{
    private OrderReport $report;

    protected function setUp(): void
    {
        $this->report = new OrderReport();
    }

    public function testEmptyOrder(): void
    {
        $expected = "ORDER SUMMARY\n"
            . "-------------\n"
            . "No items.\n";

        self::assertSame($expected, $this->report->generate(['items' => []]));
    }

    public function testSingleNormalItemBelgium(): void
    {
        $order = [
            'items' => [['n' => 'Mug', 'p' => 9.5, 'q' => 2, 'c' => 'normal']],
            'customer' => ['type' => 'normal', 'country' => 'BE'],
        ];

        $expected = "ORDER SUMMARY\n"
            . "-------------\n"
            . "Mug x2 = 19.00\n"
            . "Subtotal: 19.00\n"
            . "Shipping: 4.99\n"
            . "VAT (21%): 3.99\n"
            . "TOTAL: 27.98\n"
            . "Loyalty points earned: 19\n";

        self::assertSame($expected, $this->report->generate($order));
    }

    public function testMixedCartVipBelgium(): void
    {
        $order = [
            'items' => [
                ['n' => 'Shirt', 'p' => 29.99, 'q' => 1, 'c' => 'sale'],
                ['n' => 'Cap', 'p' => 14.5, 'q' => 3, 'c' => 'clearance'],
                ['n' => 'Socks', 'p' => 4.95, 'q' => 2, 'c' => 'normal'],
            ],
            'customer' => ['type' => 'vip', 'country' => 'BE'],
        ];

        $expected = "ORDER SUMMARY\n"
            . "-------------\n"
            . "Shirt x1 = 26.99\n"
            . "Cap x3 = 32.63\n"
            . "Socks x2 = 9.90\n"
            . "Subtotal: 69.52\n"
            . "Customer discount: -6.95\n"
            . "Shipping: 4.99\n"
            . "VAT (21%): 13.14\n"
            . "TOTAL: 80.70\n"
            . "Loyalty points earned: 62\n";

        self::assertSame($expected, $this->report->generate($order));
    }

    public function testStaffInternationalWithFreeShipping(): void
    {
        $order = [
            'items' => [['n' => 'Desk', 'p' => 120.0, 'q' => 1, 'c' => 'normal']],
            'customer' => ['type' => 'staff', 'country' => 'NL'],
        ];

        $expected = "ORDER SUMMARY\n"
            . "-------------\n"
            . "Desk x1 = 120.00\n"
            . "Subtotal: 120.00\n"
            . "Customer discount: -24.00\n"
            . "Shipping: 0.00\n"
            . "VAT (21%): 20.16\n"
            . "TOTAL: 116.16\n"
            . "Loyalty points earned: 0\n";

        self::assertSame($expected, $this->report->generate($order));
    }

    public function testMissingFieldsFallBackToDefaults(): void
    {
        // No name, no category, no customer: defaults are item/normal/BE.
        // 3.333 * 3 = 9.999, rounded to 10.00 per line.
        $order = ['items' => [['p' => 3.333, 'q' => 3]]];

        $expected = "ORDER SUMMARY\n"
            . "-------------\n"
            . "item x3 = 10.00\n"
            . "Subtotal: 10.00\n"
            . "Shipping: 4.99\n"
            . "VAT (21%): 2.10\n"
            . "TOTAL: 17.09\n"
            . "Loyalty points earned: 10\n";

        self::assertSame($expected, $this->report->generate($order));
    }

    public function testPerLineRoundingQuirkIsPreserved(): void
    {
        // Each 0.125 line rounds to 0.13 (round-half-away-from-zero), so the
        // subtotal is 0.26 — a rounding quirk that must survive any refactor.
        $order = [
            'items' => [
                ['n' => 'A', 'p' => 0.125, 'q' => 1, 'c' => 'normal'],
                ['n' => 'B', 'p' => 0.125, 'q' => 1, 'c' => 'normal'],
            ],
            'customer' => ['type' => 'normal', 'country' => 'NL'],
        ];

        $expected = "ORDER SUMMARY\n"
            . "-------------\n"
            . "A x1 = 0.13\n"
            . "B x1 = 0.13\n"
            . "Subtotal: 0.26\n"
            . "Shipping: 9.99\n"
            . "VAT (21%): 0.05\n"
            . "TOTAL: 10.30\n"
            . "Loyalty points earned: 0\n";

        self::assertSame($expected, $this->report->generate($order));
    }
}
