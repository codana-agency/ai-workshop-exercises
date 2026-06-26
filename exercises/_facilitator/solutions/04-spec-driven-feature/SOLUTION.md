# Modeloplossing — 04 spec-driven-feature

> Begeleidersmateriaal. Niet delen met deelnemers.

## Samenvatting & leerdoel

Deelnemers bouwen een prijs-/kortingscalculator (`calculatePrice` in
`src/pricing.ts`, gooit nu `not implemented`). De volgorde is de kern: **eerst
`SPEC.md` invullen**, dan **AI de gaten/ambiguïteiten in die spec laten zoeken**,
en pas daarna implementeren tot de acceptance-tests groen zijn. Leerdoel: AI als
**criticus van je eigen spec** inzetten vóór er code is.

- **AI-rol:** Architect.
- **Niveau:** Hyperact 4-5 / David 3.

## Modelaanpak

1. Vul `SPEC.md` in: doel, scope, gedrag, randgevallen, constraints
   (centen-eenheid, **half-up** afronding), acceptatiecriteria, testverwachtingen.
2. Laat AI de spec bevragen op gaten (zie hieronder) en scherp de spec aan.
3. Implementeer pas dan. De afgeleide gedragsregels uit de acceptance-tests:

| Regel | Waarde |
| --- | --- |
| Subtotaal | Σ `unitPriceCents × quantity` |
| Tier `member` | 5% korting |
| Tier `vip` | 10% korting |
| Promo `WELCOME10` (case-insensitive) | 10% korting |
| Onbekende promo | genegeerd, geen fout |
| Stacking cap | tier + promo samen **max 15%** van subtotaal |
| Afronding | **half-up** naar hele cent |
| Lege order | `{0, 0, 0}` |
| Validatie | qty ≤ 0, niet-integer qty, negatieve unit price → `RangeError` |

Indicatieve kern:

```ts
const TIER_PCT = { standard: 0, member: 5, vip: 10 };
const PROMO_PCT: Record<string, number> = { WELCOME10: 10 };
const halfUp = (n: number) => Math.floor(n + 0.5);

export function calculatePrice(input: PricingInput): PricingResult {
  for (const { unitPriceCents, quantity } of input.items) {
    if (!Number.isInteger(quantity) || quantity <= 0) throw new RangeError('quantity');
    if (unitPriceCents < 0) throw new RangeError('unitPriceCents');
  }
  const subtotalCents = input.items.reduce((s, i) => s + i.unitPriceCents * i.quantity, 0);
  const promoPct = input.promoCode ? (PROMO_PCT[input.promoCode.toUpperCase()] ?? 0) : 0;
  const pct = Math.min(TIER_PCT[input.tier] + promoPct, 15);
  const discountCents = halfUp((subtotalCents * pct) / 100);
  return { subtotalCents, discountCents, totalCents: subtotalCents - discountCents };
}
```

> Cruciaal: **percentages eerst optellen, dan cappen op 15, dan één keer
> half-up afronden.** Daardoor klopt `vip + WELCOME10` = 15% van 2550 = 382.5 →
> 383 (en niet 255 + 255 los afgerond).

## De bewuste "gaten" die AI uit de spec moet halen

Dit is wat een goede spec-review zichtbaar maakt (en wat de tests afdwingen):

- **Afrondingsregel**: 5% van 2550 = 127.5 — naar boven of beneden? (half-up →
  128). Zonder expliciete regel raadt elke implementatie iets anders.
- **Stacking**: mogen tier én promo samen? En wat is het plafond? (cap 15%).
- **Volgorde rond-en-cap**: cappen vóór of na afronden? (cap op percentage, dan
  afronden — zie boven).
- **Onbekende promo**: fout of stil negeren? (negeren, geen throw).
- **Case-sensitiviteit** van de promocode (case-insensitive).
- **Lege order** en **ongeldige input** (qty/price): wat is geldig, wat throwt?

## Veelgemaakte fouten & valkuilen

- Direct implementeren en de spec overslaan — dan zijn de tests "de spec" en
  vervalt het hele leerdoel. Bewaak de volgorde.
- De acceptance-tests napluizen en hard-coden naar de verwachte getallen.
- Floor/round-half-even gebruiken i.p.v. half-up → 127.5 wordt 127 of 128 fout.
- Elke korting apart afronden en dán cappen → `vip+promo` wordt 510 gecapt naar
  383? Mogelijk goed, maar member-combinaties lopen mis; doe het op percentage.
- Validatie vergeten (qty `1.5`, qty `0`, negatieve prijs) of verkeerde
  excepttype (moet `RangeError` zijn).
- Tests verzwakken/verwijderen om groen te halen (verboden).

## Debrief-vragen

- Welke gaten vond de AI in je spec die je zelf gemist had? Hadden die tot bugs
  geleid als je meteen had gebouwd?
- Waar was je spec achteraf nog te vaag (bv. afronding, stacking-volgorde)?
- Hoe verschoof je review: van "ziet de code er oké uit?" naar "voldoet dit aan
  de spec?" Hielp dat?
- Hoeveel rework had je na het schrijven van de spec, vergeleken met je gevoel
  bij een directe bouw-aanpak?

## Koppeling niveau & rol

- **Hyperact 4-5 / David 3:** de spec is het **contract** tussen mens en agent;
  hoe autonomer de AI, hoe belangrijker de expliciete intentie (David §5
  Spec-Driven Development).
- **David-rol:** Architect ("spec-driven feature — AI als criticus van je spec").
- Sluit aan op David's principe "Spec before code" en op het besliskader
  *"is de context duidelijk genoeg voor AI?"* — de spec maakt die context hard.
