"""Characterization tests: they capture the *current* behavior of the parser.

These are deliberately a small starting set. Part of the exercise is to add
your own tests for the cases you investigate (step Investigate/Modify in
PRIMM.md).
"""

from csv_parser import parse_csv_line


def test_plain_fields():
    assert parse_csv_line("a,b,c") == ["a", "b", "c"]


def test_quoted_field_with_comma():
    assert parse_csv_line('"a,b",c') == ["a,b", "c"]


def test_doubled_quote_is_escaped():
    assert parse_csv_line('a,"b""c",d') == ["a", 'b"c', "d"]


def test_trailing_empty_field():
    assert parse_csv_line("a,") == ["a", ""]
