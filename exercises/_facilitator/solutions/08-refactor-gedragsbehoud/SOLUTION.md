# Modeloplossing — 08 refactor-gedragsbehoud (David refactor + Tom Lab C)

> Begeleidersmateriaal. Niet delen met deelnemers.

## Samenvatting & leerdoel

`OrderReport::generate()` (PHP) is een rommelige-maar-werkende methode: één lange
functie die parsing, prijsbepaling, kortingen, verzending, btw, loyaltypunten en
formattering door elkaar doet. De **characterization-tests staan groen** en
leggen het exacte gedrag (incl. quirks) vast. Leerdoel: AI **eerst laten
analyseren/plannen** (grenzen + smells), dan in kleine, reviewbare stappen
refactoren **zonder gedrag te wijzigen**.

- **AI-rol:** Orchestrator / Architect.
- **Niveau:** Hyperact 4-5 / David 3.

## Modelaanpak

1. **Grenzen vastleggen** (`REFACTOR-PLAN.md`): exacte uitvoerstring identiek,
   publieke signatuur `generate(array $order): string` gelijk, quirks behouden.
2. **Baseline**: `composer test` groen vóór je begint.
3. **Analyse**: laat AI de smells benoemen (zie hieronder) — nog geen fixes.
4. **Kleine stappen, telkens groen + commit**, bv.:
   - Extraheer pure helpers met behoud van de exacte volgorde van bewerkingen
     en afrondingen: `lineDiscountFor($cat)`, `customerDiscountFor($type)`,
     `shippingFor($country, $discounted)`, `vatFor($amount)`,
     `loyaltyPointsFor($type, $discounted)`.
   - Vervang geneste `if/else` door vlakke lookups/early returns.
   - Scheid **berekening** van **formattering** (bouw een waardenstruct, render
     daarna de string) — pas op dat de output byte-voor-byte gelijk blijft.
   - Vervang magic numbers (`0.21`, `75`, `4.99`, `9.99`, `0.25/0.10/0.20`) door
     benoemde constanten **zonder** de waarden te wijzigen.

## Het gedrag dat NIET mag wijzigen (quirks)

- **Per-regel afronding** (de belangrijkste quirk): elke regel wordt apart met
  `round($line, 2)` afgerond vóór ze bij het subtotaal komt. Daardoor:
  `0.125 → 0.13` per regel (PHP `round` is half-**away**-from-zero), twee regels
  geven subtotaal **0.26**, niet 0.25. Wie naar "som eerst, rond daarna"
  refactort, **breekt** `testPerLineRoundingQuirkIsPreserved`.
- **Ontbrekende velden → defaults**: `n→'item'`, `q→1`, `c→'normal'`,
  `type→'normal'`, `country→'BE'`; `3.333 * 3 = 9.999 → 10.00` per regel.
- **Volgorde**: customer-discount op subtotaal, daarna shipping/btw op het
  gedisconteerde bedrag; **btw enkel op goederen** (niet op shipping).
- **Loyaltypunten**: `floor(discounted)`, en **staff verdient 0 punten**.
- **Lege order**: aparte "No items."-uitvoer (early return).
- **Customer-discount-regel** verschijnt alleen als er korting is (> 0).

## De code-smells (analyse-anker)

- Eén lange methode met gemengde verantwoordelijkheden (parsing→render).
- Geneste `if/else` i.p.v. vlakke condities (line/customer discount, shipping).
- Gedupliceerde shipping-takken per land met magische drempel `75`.
- Magic numbers verspreid (kortingen, btw 0.21, shippingbedragen).
- Slechte namen (`$it`, `$out`, `$cust`, single-letter array-keys `n/p/q/c`).

## Veelgemaakte fouten & valkuilen

- **Te grote stap ineens** (alles herschrijven) → tests breken en je weet niet
  waar. Eén wijziging per keer, tests ertussen.
- De **per-regel-afrondingsquirk wegrefactoren** (som-dan-rond) → subtotaal
  wijkt af; klassieke "stille gedragswijziging".
- Btw per ongeluk over shipping berekenen, of de volgorde discount→shipping→btw
  omgooien.
- Een quirk "fixen" omdat hij fout *lijkt* — gedragsbehoud betekent: niet
  veranderen zonder aparte, gedocumenteerde beslissing (de tests verbieden het).
- De characterization-tests aanpassen om een "mooier" getal te krijgen (verboden).
- `number_format`/`round`-combinatie veranderen waardoor afronding subtiel schuift.

## Debrief-vragen

- Bleef de wijziging bij **elke** stap reviewbaar en bleven de tests groen?
- Ging complexiteit omlaag (lengte langste methode, diepste nesting vóór→na)
  terwijl gedrag gelijk bleef?
- Welke quirk had je bijna per ongeluk "gefixt"? Hoe ving je dat op?
- Hielp AI hier vooral als uitvoerder, sparringpartner of architect?
- **Meetblad:** complexiteitsreductie, impact op leesbaarheid, ongewenste
  gedragswijzigingen (idealiter nul).

## Koppeling niveau & rol

- **Hyperact 4-5 / David 3:** AI plant en voert refactorstappen uit; de mens
  bewaakt het gedrag via characterization-tests — "humans on the loop".
- **David-rol / Tom-lab:** Orchestrator/Architect; dit combineert **David's
  refactor-met-agent-sturing** én **Tom's Lab C** in **Blok 3**.
- **Blok 3-koppeling:** standaard duo-blok C (refactor met gedragsbehoud). De
  meetpunten (complexiteitsreductie, leesbaarheid, gedragswijzigingen) voeden
  **Blok 4**: vergelijk hoe duo's risico beheersten en kalibreer "hoe groot mag
  een veilige refactorstap zijn?".
