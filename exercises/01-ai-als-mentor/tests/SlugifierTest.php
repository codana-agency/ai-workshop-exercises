<?php

declare(strict_types=1);

namespace Workshop\Mentor\Tests;

use PHPUnit\Framework\TestCase;
use Workshop\Mentor\Slugifier;

/**
 * Specification for {@see Slugifier::slugify()}.
 *
 * These tests define the expected behaviour. They are the contract: do NOT
 * change them. Make them pass by implementing the Slugifier yourself, using AI
 * only as a mentor (explanations, questions, trade-offs) — not as a generator.
 */
final class SlugifierTest extends TestCase
{
    /**
     * @dataProvider basicCases
     */
    public function testBasicSlugs(string $input, string $expected): void
    {
        self::assertSame($expected, Slugifier::slugify($input));
    }

    /**
     * @return array<string, array{0: string, 1: string}>
     */
    public static function basicCases(): array
    {
        return [
            'simple title' => ['Hello World', 'hello-world'],
            'already a slug' => ['hello-world', 'hello-world'],
            'mixed case' => ['CamelCase Title', 'camelcase-title'],
            'digits are kept' => ['Top 10 Tips', 'top-10-tips'],
            'underscores are separators' => ['snake_case_value', 'snake-case-value'],
        ];
    }

    /**
     * @dataProvider separatorCases
     */
    public function testSeparatorHandling(string $input, string $expected): void
    {
        self::assertSame($expected, Slugifier::slugify($input));
    }

    /**
     * @return array<string, array{0: string, 1: string}>
     */
    public static function separatorCases(): array
    {
        return [
            'runs collapse to one hyphen' => ['a   b', 'a-b'],
            'mixed punctuation collapses' => ['a -_- b', 'a-b'],
            'leading separators trimmed' => ['  Hello', 'hello'],
            'trailing separators trimmed' => ['Hello!!!', 'hello'],
            'surrounding separators trimmed' => ['---Hello---', 'hello'],
            'slashes and dots' => ['path/to.file', 'path-to-file'],
        ];
    }

    /**
     * @dataProvider transliterationCases
     */
    public function testTransliteratesCommonAccents(string $input, string $expected): void
    {
        self::assertSame($expected, Slugifier::slugify($input));
    }

    /**
     * @return array<string, array{0: string, 1: string}>
     */
    public static function transliterationCases(): array
    {
        return [
            'acute accents' => ['Café Olé', 'cafe-ole'],
            'umlauts' => ['Müller Straße', 'muller-strasse'],
            'eszett expands to ss' => ['Straße', 'strasse'],
            'tilde and cedilla' => ['Mañana Façade', 'manana-facade'],
            'grave accents' => ['Voilà déjà vu', 'voila-deja-vu'],
        ];
    }

    /**
     * @dataProvider edgeCases
     */
    public function testEdgeCases(string $input, string $expected): void
    {
        self::assertSame($expected, Slugifier::slugify($input));
    }

    /**
     * @return array<string, array{0: string, 1: string}>
     */
    public static function edgeCases(): array
    {
        return [
            'empty string' => ['', ''],
            'whitespace only' => ['   ', ''],
            'symbols only' => ['!!! ??? ...', ''],
            'single word' => ['PHP', 'php'],
            'numbers only' => ['2026', '2026'],
        ];
    }

    public function testResultNeverExceedsMaxLength(): void
    {
        $input = str_repeat('long title ', 20);

        $slug = Slugifier::slugify($input);

        self::assertLessThanOrEqual(Slugifier::MAX_LENGTH, strlen($slug));
    }

    public function testTruncatedSlugDoesNotEndWithHyphen(): void
    {
        // The 61st character would land on a hyphen; the cap must not leave a
        // trailing separator behind.
        $input = str_repeat('ab ', 40);

        $slug = Slugifier::slugify($input);

        self::assertLessThanOrEqual(Slugifier::MAX_LENGTH, strlen($slug));
        self::assertStringEndsNotWith('-', $slug);
        self::assertStringStartsNotWith('-', $slug);
    }
}
