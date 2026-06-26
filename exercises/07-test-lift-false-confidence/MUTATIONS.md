# MUTATIONS — handmatige mutatietest

> **Doel.** Een test die groen blijft terwijl je de productiecode "kapot" maakt,
> test in feite niets zinvols. Hieronder staan een paar **mutaties**: kleine,
> bewust foute wijzigingen in `src/money.ts`. Pas er telkens één toe en kijk of
> je tests **rood** worden. Zo niet, dan is je test betekenisloos (false
> confidence) en moet je hem aanscherpen.

## Werkwijze

1. Draai eerst je (verbeterde) tests: `npm test` → alles groen.
2. Pas **één** mutatie hieronder toe in `src/money.ts`.
3. Draai opnieuw `npm test`.
   - **Minstens één test wordt rood** → goed, je tests vangen dit gedrag.
   - **Alles blijft groen** → je mist een betekenisvolle test; voeg er een toe.
4. **Draai de mutatie terug** (herstel de originele code) vóór de volgende.

Werk één mutatie per keer en herstel telkens netjes.

## De mutaties

### M1 — `roundToCents`: afronding eruit slopen

```diff
-  return Math.round(amount * 100) / 100;
+  return Math.floor(amount * 100) / 100;
```

Een test die alleen "nette" waarden gebruikt (zoals `19.99`) merkt dit niet.

### M2 — `roundToCents`: verkeerde schaal

```diff
-  return Math.round(amount * 100) / 100;
+  return Math.round(amount * 10) / 10;
```

Vangt je test af dat er op **twee** decimalen wordt afgerond?

### M3 — `toCents`: afronding vervangen door afkappen

```diff
-  return Math.round(amount * 100);
+  return Math.trunc(amount * 100);
```

Test je een waarde waar afkappen en afronden verschillen?

### M4 — `splitEvenly`: restcenten weggooien

Nadat je `splitEvenly` hebt verbeterd zodat de delen samen exact het totaal
vormen, draai deze mutatie die terugvalt op het naïef afronden zonder de
restcenten te verdelen:

```diff
-  // jouw verbeterde verdeling die de restcenten uitdeelt
-  ...
+  const share = Math.floor(totalCents / parts);
+  return new Array(parts).fill(share);
```

Controleert een test dat de delen **samen exact het totaal** vormen, ook bij een
niet-deelbaar bedrag (bv. `splitEvenly(1000, 3)`)?

### M5 — `splitEvenly`: verkeerd aantal delen

```diff
-  return new Array(parts).fill(share);
+  return new Array(parts - 1).fill(share);
```

Test je de **lengte** van het resultaat én de som?

### M6 — `applyDiscount`: percentage omdraaien

```diff
-  return Math.round(amountCents - (amountCents * percent) / 100);
+  return Math.round((amountCents * percent) / 100);
```

Een test met `0%` of `100%` verschilt soms toevallig niet — kies je waarden zo
dat dit wél opvalt?

## De echte tool: Stryker

Dit handmatige lijstje is een lichtgewicht stand-in voor **mutation testing**.
Het echte gereedschap voor TypeScript/JavaScript is
[StrykerJS](https://stryker-mutator.io/): dat genereert automatisch honderden
mutaties en rapporteert een **mutation score** (welk percentage mutaties je
tests "doden"). Optioneel, voor wie snel klaar is: probeer Stryker lokaal op te
zetten en vergelijk de score vóór en ná jullie test-lift.
