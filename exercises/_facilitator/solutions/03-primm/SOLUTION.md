# Modeloplossing — 03 primm

> Begeleidersmateriaal. Niet delen met deelnemers.

## Samenvatting & leerdoel

Deelnemers doorlopen de **PRIMM-cyclus** (Predict → Run → Investigate → Modify →
Make) op een onbekende toestandsmachine-CSV-parser (`src/csv_parser.py`). AI is
**mentor**: ze laten hun voorspelling toetsen en hun begrip aanscherpen, niet de
code voor zich schrijven. Leerdoel: onbekende code zelfstandig lezen en het
gedrag voorspellen vóór je het draait.

- **AI-rol:** Mentor.
- **Niveau:** Hyperact 4-5 / David 3.

## Modeloplossing per demo-regel

De parser is een expliciete toestandsmachine met vier toestanden
(`FIELD_START`, `UNQUOTED`, `QUOTED`, `QUOTE_IN_QUOTED`). Correcte voorspellingen
voor de vijf `_demo()`-regels:

| # | Invoer | Output | Toelichting |
| --- | --- | --- | --- |
| 1 | `a,b,c` | `['a', 'b', 'c']` | gewone velden |
| 2 | `"a,b",c` | `['a,b', 'c']` | komma binnen quotes blijft inhoud |
| 3 | `a,"b""c",d` | `['a', 'b"c', 'd']` | `""` → één letterlijke `"` |
| 4 | `"ab"cd,e` | `['abcd', 'e']` | quote dicht, dan **gewoon door** als unquoted |
| 5 | `x,"y,z` | `['x', 'y,z']` | **niet-afgesloten quote** → verborgen randgeval |

## Het verborgen randgeval (root cause)

Regel 5 (`x,"y,z`) legt het bloot. De parser gaat bij de `"` naar `QUOTED` en
verlaat die toestand **nooit meer**, want de regel eindigt zonder sluitende
quote. Twee dingen gebeuren stil:

1. De komma in `y,z` wordt — terecht binnen quotes — als inhoud opgeslokt; er
   komt dus **geen** extra veld bij.
2. Aan het einde van de regel staat de **onvoorwaardelijke flush**
   (`fields.append("".join(buf))`, net onder de `EXERCISE:`-comment). Die voegt
   de buffer toe **ongeacht de toestand**. Een niet-afgesloten quoted veld wordt
   zo zonder enige fout of waarschuwing als "afgesloten" behandeld.

Met andere woorden: de eindflush negeert dat de machine nog in `QUOTED` zit. Een
robuuste CSV-parser (of de stdlib `csv`-module) zou hier een fout geven of
anders omgaan met de regelovergang. Dit is precies het soort niet-evidente
gedrag dat je moet kunnen lezen vóór je AI-gegenereerde code vertrouwt.

> Begeleider: regel 4 is de tweede "verrasser" — na de sluitende quote loopt de
> parser door in `UNQUOTED` en plakt `cd` aan `ab`. Geen fout, gewoon stille
> concatenatie. Goede stof voor Investigate.

## Modelaanpak Modify & Make

- **Modify (klein, gericht):** maak het randgeval expliciet — bv. na de lus
  controleren of `state is State.QUOTED` en dan een `ValueError("unterminated
  quoted field")` gooien, óf eerst een characterization-test toevoegen die het
  huidige (stille) gedrag vastlegt vóór je iets verandert.
- **Make:** een `parse_csv(text)` voor meerdere regels, of een instelbaar
  scheidingsteken — met minstens één eigen test.
- Bestaande tests in `tests/test_csv_parser.py` mogen **niet** gewijzigd worden;
  alleen toevoegen.

## Veelgemaakte fouten & valkuilen

- Direct naar **Make** springen en Predict overslaan — daarmee verdwijnt het
  hele leerdoel. Bewaak dat ze eerst voorspellen, dan draaien.
- AI-uitleg blind overnemen (copy-paste in PRIMM.md) i.p.v. zelf verifiëren tegen
  de echte output.
- Regel 5 voorspellen als een fout/exception ("unterminated quote crasht") —
  veel mensen verwachten ten onrechte een crash; het gedrag is juist stil.
- Regel 4 voorspellen als `['ab', 'cd', 'e']` of een fout, i.p.v. `['abcd','e']`.
- De Modify-stap te groot maken (parser herschrijven) i.p.v. één gerichte change.

## Debrief-vragen

- Hoe goed kwam je voorspelling overeen, vooral bij regel 4 en 5? Waar werd je
  onzeker en waarom?
- Kun je het verborgen randgeval (niet-afgesloten quote + onvoorwaardelijke
  eindflush) in eigen woorden uitleggen?
- Heeft AI je begrip echt vergroot, of werd het een shortcut waarmee je code
  overnam zonder te snappen waarom ze werkt?
- Welke vraag aan de AI bracht het meeste inzicht? Waar moest je AI-uitleg zelf
  nog verifiëren?

## Koppeling niveau & rol

- **Hyperact 4-5 / David 3:** mens bewaakt, AI ondersteunt het begrip — bewust
  laag-autonoom omdat het leerdoel *begrijpen* is, niet *produceren*.
- **David-rol:** Mentor ("PRIMM met AI — AI als leermiddel, niet als shortcut").
- Sluit aan op David's PRIMM-principes "Predict before you run" en "Test every AI
  explanation": de oefening dwingt beide expliciet af.
