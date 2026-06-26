<?php

declare(strict_types=1);

namespace Kata;

use InvalidArgumentException;

/**
 * Roman numeral kata (PHP).
 *
 * Specification (identical across all three languages of this exercise):
 *  - Accepts integers in the range 1..3999 (inclusive).
 *  - Returns the uppercase Roman numeral using standard subtractive notation
 *    (IV, IX, XL, XC, CD, CM).
 *  - Throws InvalidArgumentException for values outside 1..3999.
 *
 * Examples: 1 -> "I", 4 -> "IV", 2024 -> "MMXXIV", 3999 -> "MMMCMXCIX".
 */
final class RomanNumerals
{
    public static function toRoman(int $value): string
    {
        // EXERCISE: conversie is nog niet geïmplementeerd; maak alle tests groen
        // volgens de specificatie hierboven (inclusief de validatie). (geen oplossing)
        throw new InvalidArgumentException('not implemented');
    }
}
