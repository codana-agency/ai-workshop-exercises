"""A tiny CSV-line parser built as an explicit state machine.

It splits a single line into fields and supports quoted fields that may
contain commas, plus the classic "escape a quote by doubling it" trick
(`""` inside a quoted field becomes a single `"`).

Run this module directly to see it parse a few example lines:

    python src/csv_parser.py
"""

from __future__ import annotations

from enum import Enum, auto


class State(Enum):
    """States of the line parser."""

    FIELD_START = auto()  # at the very beginning of a field
    UNQUOTED = auto()  # reading a plain, unquoted field
    QUOTED = auto()  # inside a "..." quoted field
    QUOTE_IN_QUOTED = auto()  # just saw a '"' while inside a quoted field


def parse_csv_line(line: str) -> list[str]:
    """Split a single CSV line into a list of field values.

    Quoted fields may contain commas. A doubled quote (`""`) inside a
    quoted field is read as a single literal quote character.
    """
    fields: list[str] = []
    buf: list[str] = []
    state = State.FIELD_START

    for ch in line:
        if state is State.FIELD_START:
            if ch == '"':
                state = State.QUOTED
            elif ch == ",":
                fields.append("")
            else:
                buf.append(ch)
                state = State.UNQUOTED

        elif state is State.UNQUOTED:
            if ch == ",":
                fields.append("".join(buf))
                buf = []
                state = State.FIELD_START
            else:
                buf.append(ch)

        elif state is State.QUOTED:
            if ch == '"':
                state = State.QUOTE_IN_QUOTED
            else:
                buf.append(ch)

        elif state is State.QUOTE_IN_QUOTED:
            if ch == '"':
                buf.append('"')
                state = State.QUOTED
            elif ch == ",":
                fields.append("".join(buf))
                buf = []
                state = State.FIELD_START
            else:
                buf.append(ch)
                state = State.UNQUOTED

    # EXERCISE: kijk goed naar wat er met de toestand gebeurt aan het einde van de regel
    fields.append("".join(buf))
    return fields


def _demo() -> None:
    examples = [
        "a,b,c",
        '"a,b",c',
        'a,"b""c",d',
        '"ab"cd,e',
        'x,"y,z',
    ]
    for line in examples:
        print(f"{line!r:>14}  ->  {parse_csv_line(line)}")


if __name__ == "__main__":
    _demo()
