# Modeloplossing — 02 bekende-vs-onbekende-taal

> Begeleidersmateriaal. Niet delen met deelnemers.

## Samenvatting & leerdoel

Dezelfde Romeinse-cijfer-kata (`toRoman` / `to_roman`) in drie zelfstandige
subprojecten: **TypeScript** (huisstack, "bekend"), **Python** en **PHP**
("minder bekend"). De kata is triviaal; het echte leerdoel is de
**discerner-grens** voelen: in welke taal kun je AI-output nog regel voor regel
beoordelen, en waar leun je vooral op de groene tests?

- **AI-rol:** Discerner.
- **Niveau:** Hyperact 4-5 / David 3.

## Modelaanpak

Identieke spec in alle drie de talen: integers **1..3999**, standaard
**aftrekkende notatie** (IV, IX, XL, XC, CD, CM), fout buiten bereik. De
canonieke oplossing is de greedy waarde→symbool-tabel:

```ts
export function toRoman(value: number): string {
  if (!Number.isInteger(value) || value < 1 || value > 3999) {
    throw new RangeError(`out of range: ${value}`);
  }
  const table: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let n = value, out = "";
  for (const [v, sym] of table) {
    while (n >= v) { out += sym; n -= v; }
  }
  return out;
}
```

Python (`ValueError`, `isinstance(value, int)` — let op: `bool` is subclass van
`int`) en PHP (`InvalidArgumentException`, `int`-type hint) volgen exact dezelfde
tabel. Het gedrag moet tussen de talen identiek blijven.

## Het bewuste aandachtspunt: de validatie verschilt per taal

Dit is de kern van de discerner-oefening — **de drie suites zijn niet identiek**:

- **TS** test `rejects non-integer values` (`toRoman(3.5)` gooit) — `number`
  dekt floats, dus de validatie moet expliciet `Number.isInteger` checken.
- **Python** test óók `to_roman(3.5)` → `ValueError`; type hints worden niet
  afgedwongen, dus ook hier expliciet valideren.
- **PHP laat de niet-integer-test bewust weg.** De `int`-type hint +
  `declare(strict_types=1)` dwingt het al af op taalniveau: `toRoman(3.5)` is een
  `TypeError` nog vóór de functie draait. Een aparte test zou dat dubbelop doen.

> Aandachtspunt voor de begeleider: dit verschil is de "aha" van de oefening.
> Wie de TS-oplossing klakkeloos naar PHP kopieert, schrijft overbodige
> niet-integer-validatie; wie van PHP naar Python/TS kopieert, **vergeet** de
> integer-check en faalt op `3.5`. Je kunt de output dus niet taal-onafhankelijk
> beoordelen — precies het punt.

## Veelgemaakte fouten & valkuilen

- AI-output in Python/PHP "groen = goed" verklaren zonder de notatie zelf te
  lezen (bv. additieve fout `DCCCC` i.p.v. `CM` zou tests halen als de tabel
  fout staat — controleer de tabel-volgorde).
- De integer-check vergeten in TS/Python (float-invoer) omdat PHP die niet test.
- Fouttype verwarren: PHP verwacht `InvalidArgumentException`, Python
  `ValueError`, TS gooit `RangeError` (de TS-test checkt enkel "throws").
- Tests aanpassen/verzwakken om groen te halen (verboden).
- In Python `bool` als geldige `int` doorlaten (randgeval; niet getest maar goed
  om te benoemen).

## Debrief-vragen

- In welke taal kon je de AI-output regel voor regel beoordelen, en in welke
  leunde je vooral op de tests? Geef je zekerheid een cijfer 1-5 per ronde.
- Viel het je op dat de PHP-suite de niet-integer-test mist? Wat zegt dat over
  "de tests zijn mijn vangnet" als de tests zelf per taal verschillen?
- Waar werd je het meest onzeker en wat had je nodig (extra test, uitleg, andere
  bron) om die onzekerheid weg te nemen?
- Wat betekent dit voor wanneer je AI zonder extra controles laat werken?

## Koppeling niveau & rol

- **Hyperact 4-5 / David 3:** AI voert uit, mens beoordeelt — maar de oefening
  laat juist voelen dat je beoordelingsvermogen **daalt** in onbekend terrein.
- **David-rol:** Discerner ("bekende vs. onbekende taal — voel je discerner-grens").
- Sluit direct aan op het besliskader: *"is de context duidelijk / kan ik snel
  en goed controleren wat AI oplevert?"* In een onbekende taal verschuift het
  antwoord, en dus mogelijk het gepaste autonomieniveau.
