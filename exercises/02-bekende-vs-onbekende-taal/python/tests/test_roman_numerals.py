import pytest

from roman_numerals import to_roman


def test_converts_the_smallest_valid_value():
    assert to_roman(1) == "I"


def test_uses_subtractive_notation_for_4_and_9():
    assert to_roman(4) == "IV"
    assert to_roman(9) == "IX"


def test_combines_additive_and_subtractive_parts():
    assert to_roman(14) == "XIV"
    assert to_roman(40) == "XL"
    assert to_roman(90) == "XC"
    assert to_roman(400) == "CD"
    assert to_roman(900) == "CM"


def test_converts_multi_digit_values():
    assert to_roman(2024) == "MMXXIV"


def test_converts_the_largest_valid_value():
    assert to_roman(3999) == "MMMCMXCIX"


def test_rejects_values_below_the_valid_range():
    with pytest.raises(ValueError):
        to_roman(0)
    with pytest.raises(ValueError):
        to_roman(-5)


def test_rejects_values_above_the_valid_range():
    with pytest.raises(ValueError):
        to_roman(4000)


def test_rejects_non_integer_values():
    with pytest.raises(ValueError):
        to_roman(3.5)
