<?php

declare(strict_types=1);

namespace Kata\Tests;

use InvalidArgumentException;
use Kata\RomanNumerals;
use PHPUnit\Framework\TestCase;

final class RomanNumeralsTest extends TestCase
{
    public function testConvertsTheSmallestValidValue(): void
    {
        $this->assertSame('I', RomanNumerals::toRoman(1));
    }

    public function testUsesSubtractiveNotationForFourAndNine(): void
    {
        $this->assertSame('IV', RomanNumerals::toRoman(4));
        $this->assertSame('IX', RomanNumerals::toRoman(9));
    }

    public function testCombinesAdditiveAndSubtractiveParts(): void
    {
        $this->assertSame('XIV', RomanNumerals::toRoman(14));
        $this->assertSame('XL', RomanNumerals::toRoman(40));
        $this->assertSame('XC', RomanNumerals::toRoman(90));
        $this->assertSame('CD', RomanNumerals::toRoman(400));
        $this->assertSame('CM', RomanNumerals::toRoman(900));
    }

    public function testConvertsMultiDigitValues(): void
    {
        $this->assertSame('MMXXIV', RomanNumerals::toRoman(2024));
    }

    public function testConvertsTheLargestValidValue(): void
    {
        $this->assertSame('MMMCMXCIX', RomanNumerals::toRoman(3999));
    }

    public function testRejectsValuesBelowTheValidRange(): void
    {
        $this->expectException(InvalidArgumentException::class);
        RomanNumerals::toRoman(0);
    }

    public function testRejectsValuesAboveTheValidRange(): void
    {
        $this->expectException(InvalidArgumentException::class);
        RomanNumerals::toRoman(4000);
    }
}
