# Modeloplossing — 07 test-lift-false-confidence (Tom Lab B)

> Begeleidersmateriaal. Niet delen met deelnemers.

## Samenvatting & leerdoel

Een `money.ts`-module (`roundToCents`, `toCents`, `splitEvenly`,
`applyDiscount`) heeft groene maar **bewust zwakke** tests die alleen "nette"
getallen gebruiken. Er zit minstens één **latente randgeval-bug** in. Leerdoel:
AI edge cases laten voorstellen, alleen de **betekenisvolle** tests behouden, en
met `MUTATIONS.md` (M1-M6) controleren dat de tests echt **rood** worden als het
gedrag verandert — d.w.z. false confidence detecteren.

- **AI-rol:** Discerner.
- **Niveau:** Hyperact 4-5 / David 3.

## De latente bug (root cause)

```ts
export function splitEvenly(totalCents: number, parts: number): number[] {
  const share = Math.floor(totalCents / parts);
  return new Array(parts).fill(share);
}
```

Bij een **niet-deelbaar** bedrag gaan restcenten verloren:
`splitEvenly(1000, 3)` → `[333, 333, 333]` = **999**, één cent verdwenen. De
meegeleverde tests gebruiken alleen deelbare bedragen (1000/4, 900/3) en missen
dit volledig. Dit is de kernbug; de andere functies hebben subtielere zwaktes
(zie mutaties).

## Modelaanpak

1. Voeg betekenisvolle edge-case tests toe die het **juiste** gedrag vastpinnen
   (niet de huidige bug bevriezen):
   - `roundToCents`: half-up grens (`1.005`), negatieve bedragen,
     floating-point-gevallen (`0.1 + 0.2`).
   - `toCents`: waarde waar afronden ≠ afkappen (bv. `19.999` → `2000`, niet
     `1999`); `roundToCents`/`toCents`-koppeling.
   - `splitEvenly`: **som van de delen == totaal** bij niet-deelbaar bedrag, plus
     lengte == `parts`. Dit legt de bug bloot.
   - `applyDiscount`: een percentage waarbij omdraaien (`korting` vs.
     `restbedrag`) een **ander** getal geeft — dus níet 0%/100%/50%.
2. Beslis of je de bug **fixt** of (minstens) **vastpint**. Een correcte
   `splitEvenly` deelt de restcenten uit:

```ts
export function splitEvenly(totalCents: number, parts: number): number[] {
  const base = Math.floor(totalCents / parts);
  const remainder = totalCents - base * parts;
  return Array.from({ length: parts }, (_, i) => base + (i < remainder ? 1 : 0));
}
```

3. Verifieer met `MUTATIONS.md`: pas elke mutatie één voor één toe en bevestig
   dat minstens één test **rood** wordt. Optioneel: StrykerJS draaien en de
   mutation score vóór/ná vergelijken.

## Wat de mutaties moeten "doden"

| Mut | Verandering | Test die het vangt |
| --- | --- | --- |
| M1 | round → floor in `roundToCents` | waarde net boven halve cent |
| M2 | `*100` → `*10` (verkeerde schaal) | assert op twee decimalen |
| M3 | round → trunc in `toCents` | waarde waar afkappen ≠ afronden |
| M4 | restcenten weggooien in `splitEvenly` | som-delen == totaal bij niet-deelbaar |
| M5 | `parts-1` lengte | lengte == `parts` én som |
| M6 | korting omdraaien | percentage waar omdraaien afwijkt |

## Veelgemaakte fouten & valkuilen

- **Veel tests die niets toevoegen**: meer "nette getallen"-tests schrijven die
  groen-maar-betekenisloos blijven (precies de valkuil die de oefening toont).
- De huidige **buggy** uitkomst als "verwacht" vastpinnen
  (`expect(splitEvenly(1000,3)).toEqual([333,333,333])`) i.p.v. het juiste gedrag.
- Mutaties niet één-voor-één terugdraaien → verwarrende rode suite.
- Tests verzwakken/verwijderen om groen te blijven (verboden).
- Vergeten te checken dat een nieuwe test ook echt **rood** wordt bij de mutatie
  (anders test je nog steeds niets).

## Debrief-vragen

- Hoeveel **zinvolle** testcases kwamen erbij (niet louter aantal)? Welke
  randgevallen vond je (restcenten, afronding, omgedraaide korting)?
- Welke mutaties bleven groen bij je eerste poging — wat zegt dat over je
  oorspronkelijke vertrouwen?
- Hoe onderhoudbaar zijn je tests? Voegde de AI ruis toe die je hebt geschrapt?
- Koos je voor fixen of vastpinnen van `splitEvenly`, en waarom?
- **Meetblad:** toename zinvolle testcases, aantal gedetecteerde randgevallen,
  onderhoudbaarheid.

## Koppeling niveau & rol

- **Hyperact 4-5 / David 3:** AI genereert testkandidaten; de mens **discernt**
  welke betekenisvol zijn — sluit direct aan op de valkuil uit Tom's input
  "gegenereerde tests die groen zijn maar niets betekenen".
- **David-rol / Tom-lab:** Discerner; dit is **Tom's Lab B** in **Blok 3**.
- **Blok 3-koppeling:** standaard duo-blok B. De meetpunten (zinvolle cases,
  randgevallen, onderhoudbaarheid) voeden **Blok 4**: vergelijk hoe duo's false
  confidence opspoorden en kalibreer de teamdrempel "wanneer is een test goed
  genoeg?".
