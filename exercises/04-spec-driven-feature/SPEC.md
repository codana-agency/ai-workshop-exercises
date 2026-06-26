# SPEC — <feature-naam>

> **Sjabloon.** Vul deze spec **eerst** in, vóór je ook maar één regel
> implementatie laat schrijven. Dit is je ontwerp; de acceptance-tests in
> `tests/` zijn enkel het vangnet. Laat de AI daarna deze spec nalezen en
> **gaten/ambiguïteiten** aanwijzen — pas dan bouw je.
>
> Dit is **niet** de oefenfiche (`README.md`). Dit bestand vul je zelf in.

## 1. Doel

<Waarom bestaat deze feature? Welk probleem lost ze op, voor wie?>

## 2. Scope

**In scope:**

- <wat hoort er zeker bij>

**Out of scope:**

- <wat valt er bewust buiten>

## 3. Gedrag (happy path)

<Beschrijf het normale gedrag in heldere stappen of regels. Wees concreet:
welke input gaat erin, welke output komt eruit?>

## 4. Randgevallen

<Som de randgevallen op die je expliciet wilt afdekken. Denk aan: lege input,
afronding, combinaties, grenswaarden, ongeldige input, ...>

| # | Randgeval | Verwacht gedrag |
| --- | --- | --- |
| 1 | <...> | <...> |
| 2 | <...> | <...> |

## 5. Constraints & aannames

<Niet-functionele eisen en aannames: eenheden (bv. bedragen in hele centen),
afrondingsregel (bv. half-up), determinisme, performance, foutafhandeling
(throwen vs. terugkeren), enz.>

## 6. Acceptatiecriteria

<Concrete, toetsbare criteria. "Klaar" = wanneer? Koppel ze waar mogelijk aan
de scenario's in de acceptance-tests.>

- [ ] <criterium 1>
- [ ] <criterium 2>

## 7. Testverwachtingen

<Welke scenario's moeten getest zijn? Welke randgevallen mogen niet ontbreken?
Welke tests zou je toevoegen bovenop de meegeleverde acceptance-tests?>

---

### Notitie / Codana-context

<Hier kan later domeinspecifieke context worden ingeplugd (echte tariefregels,
kortingsstructuren, ...). Houd de spec generiek-realistisch tot dan.>
