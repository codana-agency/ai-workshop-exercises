# PRIMM-werkblad — `csv_parser.py`

> PRIMM = **P**redict → **R**un → **I**nvestigate → **M**odify → **M**ake.
> Werk de stappen **in volgorde** af. Sla **Predict** niet over: voorspel
> eerst, draai daarna pas. AI is in deze oefening je **mentor**, niet je
> uitvoerder (zie de regels in `README.md`).

De code staat in [`src/csv_parser.py`](src/csv_parser.py). Het is een
toestandsmachine die één regel opsplitst in velden, met ondersteuning voor
velden tussen aanhalingstekens.

---

## 1. Predict (voorspel — nog NIET draaien)

Lees alleen de code. Schrijf hieronder op wat je verwacht dat `_demo()`
afdrukt. Noteer ook hoe **zeker** je bent (1–5) en waarom.

| # | Invoer (regel) | Jouw voorspelling van de output | Zekerheid 1–5 |
| --- | --- | --- | --- |
| 1 | `a,b,c` | <…> | <…> |
| 2 | `"a,b",c` | <…> | <…> |
| 3 | `a,"b""c",d` | <…> | <…> |
| 4 | `"ab"cd,e` | <…> | <…> |
| 5 | `x,"y,z` | <…> | <…> |

Welke regel vond je het lastigst te voorspellen, en waarom?

> <jouw antwoord>

---

## 2. Run (draai en vergelijk)

```bash
python src/csv_parser.py
# en de characterization-tests:
pytest
```

Noteer de **echte** output naast je voorspelling. Waar zat je ernaast?

| # | Voorspeld | Werkelijk | Klopte het? |
| --- | --- | --- | --- |
| 1 | <…> | <…> | <…> |
| 2 | <…> | <…> | <…> |
| 3 | <…> | <…> | <…> |
| 4 | <…> | <…> | <…> |
| 5 | <…> | <…> | <…> |

---

## 3. Investigate (onderzoek — AI als mentor)

Gebruik AI hier **om te begrijpen**, niet om te herschrijven. Stel vragen als:

- "Leg uit *waarom* regel 4 (`"ab"cd`) dit resultaat geeft. Welke toestand
  doorloopt de parser stap voor stap?"
- "Wat zijn de trade-offs van deze aanpak met een toestandsmachine t.o.v.
  `line.split(",")` of de `csv`-module uit de standaardbibliotheek?"
- "Welke invoer zou dit programma *verrassend* of *fout* kunnen afhandelen?"

Schrijf je bevindingen op (in je eigen woorden — niet copy-paste van de AI):

- Hoe werkt het escapen van een dubbele quote (`""`)?

  > <jouw antwoord>

- Er zit een **verborgen randgeval** in deze parser. Welke invoer legt het
  bloot, en wat gebeurt er dan precies?

  > <jouw antwoord>

- Welke vraag stelde je aan de AI die je begrip echt vooruithielp?

  > <jouw antwoord>

---

## 4. Modify (pas een klein stukje aan)

Kies **één** kleine, gerichte wijziging en voer ze zelf uit (AI mag uitleggen,
jij typt). Draai daarna `pytest` opnieuw.

Voorbeelden:
- Laat de parser het verborgen randgeval expliciet signaleren in plaats van het
  stil door te laten.
- Voeg een characterization-test toe die het huidige (verrassende) gedrag
  vastlegt vóór je iets wijzigt.

Wat heb je gewijzigd en wat veranderde er aan de output/tests?

> <jouw antwoord>

---

## 5. Make (maak iets nieuws)

Bouw zelf een kleine uitbreiding op de parser, bv.:
- een functie `parse_csv(text: str) -> list[list[str]]` voor meerdere regels;
- ondersteuning voor een instelbaar scheidingsteken (bv. `;`).

Schrijf er minstens één eigen test bij.

Wat heb je gemaakt en hoe heb je het getest?

> <jouw antwoord>

---

## Reflectie

- Heeft AI je **begrip** vergroot, of werd het een **shortcut** waarmee je code
  overnam zonder te snappen waarom ze werkt?

  > <jouw antwoord>

- Waar merkte je dat je de AI-uitleg zelf nog moest verifiëren?

  > <jouw antwoord>
