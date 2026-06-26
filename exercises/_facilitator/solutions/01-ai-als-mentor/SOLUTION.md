# Modeloplossing — 01 ai-als-mentor

> Begeleidersmateriaal. Niet delen met deelnemers.

## Samenvatting & leerdoel

Deelnemers implementeren **zelf** `Slugifier::slugify()` (PHP), terwijl AI
enkel als **mentor** mag optreden: uitleg, vragen, hints en trade-offs — geen
finale code. Leerdoel: een subtiele spec zelf naar correcte code vertalen en
AI inzetten om je begrip te vergroten i.p.v. het denkwerk uit te besteden.

- **AI-rol:** Mentor (vleugje Discerner — elke hint wordt beoordeeld).
- **Niveau:** Hyperact 4-5 / David 3. Harde constraint: **AI mag alleen
  coachen, geen finale/plakbare code of 1-op-1 pseudocode.**

## Modelaanpak

De tests in `tests/SlugifierTest.php` zijn het contract. Eén werkende route
(handmatig, regel voor regel):

1. **Transliteratie eerst** — map accenten naar ASCII vóór je lowercaset.
   Let op `ß → ss` (uitbreiding, geen 1-op-1 vervanging). Een tekenmap of
   `iconv('UTF-8','ASCII//TRANSLIT', …)` kan, maar `iconv` is locale-afhankelijk
   en geeft soms `'e` i.p.v. `e`; een eigen map is voorspelbaarder en is hier
   het veiligst voor de testset (é, ü, ñ, ç, à, ö, ß…).
2. **Lowercasen.**
3. **Niet-alfanumeriek → scheidingsteken**, dan **runs samenvoegen** tot één
   `-` (spaties, `_`, `/`, `.`, leestekens vallen allemaal samen).
4. **Trimmen** van leidende/volgende `-`.
5. **Lengte cappen** op `MAX_LENGTH = 60`, en daarna **opnieuw rechts trimmen**
   zodat de afgekapte slug niet op een `-` eindigt.

Indicatieve eindrichting (PHP, regex-variant):

```php
public static function slugify(string $input): string
{
    $map = [
        'à'=>'a','á'=>'a','â'=>'a','ã'=>'a','ä'=>'a',
        'è'=>'e','é'=>'e','ê'=>'e','ë'=>'e',
        'ì'=>'i','í'=>'i','î'=>'i','ï'=>'i',
        'ò'=>'o','ó'=>'o','ô'=>'o','õ'=>'o','ö'=>'o',
        'ù'=>'u','ú'=>'u','û'=>'u','ü'=>'u',
        'ñ'=>'n','ç'=>'c','ß'=>'ss',
    ];
    $s = strtr($input, $map + array_change_key_case($map, CASE_UPPER));
    $s = strtolower($s);
    $s = preg_replace('/[^a-z0-9]+/', '-', $s);
    $s = trim($s, '-');
    if (strlen($s) > self::MAX_LENGTH) {
        $s = rtrim(substr($s, 0, self::MAX_LENGTH), '-');
    }
    return $s;
}
```

> Dit is referentiemateriaal voor de begeleider, **niet** om voor te zeggen.

## Het bewuste aandachtspunt / randgevallen

- **`ß → ss`** is het klassieke struikelblok: het is een 1-op-2 uitbreiding,
  geen vervanging. `array_change_key_case` op een map met `ß` levert geen apart
  hoofdletterprobleem, maar wie naïef per teken vervangt met dezelfde lengte
  faalt op `Straße → strasse`.
- **Volgorde** is cruciaal: lowercasen na transliteratie; cappen na trimmen,
  maar dan **nog eens** trimmen (de test `testTruncatedSlugDoesNotEndWithHyphen`
  zorgt dat het 61e teken net op een `-` zou landen).
- **Lege resultaten**: enkel symbolen / enkel whitespace / lege string → `''`.

## Veelgemaakte fouten & valkuilen

- De AI alsnog "schrijf de regex even voor mij" vragen — dit ondermijnt het
  hele leerdoel; stuur terug naar uitleg/hints.
- Cappen vóór trimmen (of vergeten opnieuw te trimmen) → trailing `-`.
- `ß` als één teken vervangen → lengte/inhoud klopt niet.
- `iconv`-transliteratie blind vertrouwen zonder de output te checken
  (locale-afhankelijk, kan `'`-tekens achterlaten).
- Lowercasen vóór transliteratie en dan struikelen over hoofdletter-accenten.

## Debrief-vragen

- Welke hint van de AI gaf het meeste inzicht, welke leidde je af?
- Welk randgeval (bv. `ß`, de trailing-hyphen na cap) had je zónder de tests
  gemist?
- Kon je elke hint echt beoordelen, of nam je iets op vertrouwen aan? Waar werd
  je onzeker — en wat zegt dat over je discerner-grens?
- Merkbaar verschil met "AI de code laten genereren": begreep je de
  bewerkingsvolgorde beter?

## Koppeling niveau & rol

- **Hyperact 4-5 / David 3 (Agentic Coding):** mens schrijft, AI bewaakt mee als
  coach. Dit is bewust de **onderkant** van de streefzone — minimale autonomie,
  maximaal begrip.
- **David-rol:** Mentor ("AI als mentor, niet als uitvoerder") met Discerner-rand.
- Koppelt aan de besliskadervraag *"is de context duidelijk genoeg / kan ik het
  zelf beoordelen?"* — hier houden we de mens expliciet in de lead.
