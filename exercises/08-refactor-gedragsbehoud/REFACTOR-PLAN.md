# Refactor-werkblad — gedragsbehoud

Vul dit werkblad **eerst** in (AI als orchestrator/architect), vóór je ook maar
één regel `src/` aanraakt. Het is je plan én je vangrail.

## 1. Grenzen — wat mag NIET veranderen

> Leg expliciet vast wat hetzelfde moet blijven. Dit is je contract.

- [ ] De **exacte uitvoerstring** van `OrderReport::generate()` blijft identiek
      voor alle inputs (de characterization-tests bewaken dit).
- [ ] De **publieke signatuur** (`generate(array $order): string`) blijft gelijk.
- [ ] Bestaande **quirks** blijven behouden (bv. per-regel afronding, gedrag bij
      ontbrekende velden, staf verdient geen punten). Vul aan wat je nog opmerkt:
  - [ ] ...
  - [ ] ...

## 2. Wat mag WEL veranderen (refactor-doelen)

> Beschrijf wat je beter wilt maken, in meetbare termen.

- [ ] ...
- [ ] ...
- [ ] ...

## 3. Analyse (laat AI de code eerst lezen en de smells benoemen)

> Noteer de belangrijkste code-smells die je samen met AI vindt. Nog geen fixes.

| # | Smell / probleem | Waar (regel/methode) |
| --- | --- | --- |
| 1 |  |  |
| 2 |  |  |
| 3 |  |  |

## 4. Stappenplan (kleine, reviewbare stappen)

> Elke stap: één kleine wijziging → tests draaien → groen → commit. Nooit twee
> dingen tegelijk. Vul de stappen zelf in (volgorde van laag naar hoog risico).

1. [ ] Baseline: draai `composer test` — alle characterization-tests groen?
2. [ ] Stap: ...
3. [ ] Stap: ...
4. [ ] Stap: ...
5. [ ] Stap: ...
6. [ ] Eindcontrole: `composer test` groen **en** `composer lint` groen.

## 5. Meetpunten (vul in na afloop)

- **Complexiteitsreductie:** lengte langste methode vóór → na: ___ → ___ regels;
  diepste nesting vóór → na: ___ → ___.
- **Leesbaarheid:** wat is nu duidelijker (namen, verantwoordelijkheden)?
- **Ongewenste gedragswijzigingen:** bleef elke characterization-test bij elke
  stap groen? Zo nee: wat ging er mis en hoe merkte je het?
