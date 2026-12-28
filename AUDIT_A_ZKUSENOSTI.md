# Audit biblických textů, výkladů a zkušenosti z oprav

> Souhrnná zpráva z kontroly kompletního oddílu **Písmo** (Matouš `Mt 1–28`, Marek `Mk 1–16`), jeho výkladového aparátu (`pericopes`, `difficultPassages`), pomocných funkcí (`bibleUtils.ts`) a uživatelského rozhraní (`BibleReaderView.tsx`).
>
> **Závazná zásada úprav:** Původní text biblických veršů (`verses[].text`, přepis Sýkora–Hejčl 1947) zůstal **beze změny**. Opraveny byly výhradně chyby a nelogičnosti ve výkladech, mapování nejasných míst, aplikační logice, zobrazení uložených vět a automatických testech.

---

## 1. Co bylo opraveno

### 1.1 Faktické a teologické nepřesnosti ve výkladech

| Místo | Původní problém | Provedená oprava |
| --- | --- | --- |
| `Mt 23,13–39` (`mt-23-13-39`, `prayerImpulse`) | Modlitba oslovovala město (*„Jerusaleme, shromáždi i moje roztěkané srdce pod ochranná křídla své milosti.“*), přestože v evangeliu shromažďuje jako kvočna pod svá křídla Kristus. | Změněno na modlitbu k Pánu Ježíši (*„Pane Ježíši, shromáždi i moje roztěkané srdce pod ochranná křídla své milosti, ať před Tebou nezůstává zavřené.“*). |
| `Mk 10,46–52` (`mk-10-46-52`, `context`) | Výklad tvrdil *„Žebrák zvaný jinde Bartimaios“*, ačkoli jméno Bartimeus uchovává právě jedině Markovo evangelium (Matouš mluví o dvou bezejmenných slepcích, Lukáš o jednom bezejmenném). | Upraveno na *„Slepý žebrák Bartimeus (jehož jméno zachovává právě jedině Marek)“*. |
| `Mk 15,40–47` (`mk-15-40-47`, `prayerImpulse`) | Modlitební podnět děkoval za přítomnost Ježíšovy matky pod křížem (*„za věrnost Tvé Matky a žen pod křížem“*), tu však Marek v dané perikopě nejmenuje (uvádí ji až Jan 19,25–27). | Zpřesněno na *„za věrnost galilejských žen pod křížem“*. |
| `Mt 7,1–12` (`mt-7-1-12`, `catholicTradition`) | Komentář odkazoval na *„Zlaté pravidlo v 12. verši“*, zatímco v zobrazeném členění veršů v aplikaci stojí Zlaté pravidlo rozdělené do veršů `Mt 7,11–12` (*11: „Všecko tedy, co chcete...“*, *12: „neboť to jest zákon i proroci.“*). | Výklad upraven tak, aby přesně odkazoval na verše 11–12 v zobrazeném členění textu, aniž by se sahalo na `verses[].text`. |

### 1.2 Zpřesnění odkazů na tištěný Sýkorův komentář a opravy překlepů

- **`Mt 3,15` (`mt-3-diff-spravedlnost`):** Místo matoucího *„Jak píše Sýkora ve své poznámce“* (která v UI není přítomna jako poznámka pod čarou) zpřesněno na *„Jak připomíná Sýkorův tištěný komentář“* a výslovně doplněno upozornění, že v zobrazeném textu verše `3,15` zůstal z předlohy přepis *„správnost“*.
- **`Mk 8,39–9,1` (`mk-8-diff-neokusi-smrti`):** Podobně zpřesněno z *„Sýkorova poznámka“* na *„Sýkorův tištěný komentář“*.
- **`Mk 12,1–12` (`mk-12-1-12`, `catholicTradition`):** Opraven chybný pád *„v ‚kamenů zavrženém staviteli‘“* na *„v ‚kameni zavrženém staviteli‘“*.
- **`Mt 15,1–20` (`mt-15-1-20`, `catholicTradition`):** Doplněno chybějící zvratné zájmeno *„z něhož rodí jak hřích“* → *„z něhož se rodí jak hřích“*.
- **`Mt 15,21–28` (`mt-15-diff-kananejska`):** Opravena zkomolenina citátu *„(‚odbudi ji!‘)“* na *„(‚Odbuď ji‘)“* podle verše `Mt 15,23`.

### 1.3 Chyby v datové struktuře a logice `difficultPassages`

1. **Rozdělení sloučeného nejasného místa v `Mt 12` (`mt-12-diff-jonas`):**
   - Původní záznam `mt-12-diff-jonas` pokrýval rozsah `Mt 12,31–40` a byl přiřazen pouze k perikopě `mt-12-38-50`, přestože `Mt 12,31–32` (rouhání proti Duchu svatému) patří do předchozí perikopy `mt-12-22-37` a mezi nimi leží další verše o stromu a plodech (`Mt 12,33–37`).
   - Rozděleno na dva samostatné záznamy:
     - **`mt-12-diff-duch`** (`Mt 12,31–32`, perikopa `mt-12-22-37`) – neodpustitelný hřích proti Duchu svatému,
     - **`mt-12-diff-jonas`** (`Mt 12,38–40`, perikopa `mt-12-38-50`) – Jonášovo znamení a tři dny v srdci země.
   - Celkový počet nejasných míst v Matoušovi tím vzrostl z `31` na `32` (u Marka zůstává `30`, celkem `62`).

2. **Podpora nespojitých rozsahů (`verseRanges`) u `Mk 1,24–25 a 1,34` (`mk-1-diff-tajemstvi`):**
   - Dřívější model uměl jen souvislý interval `verseStart..verseEnd` (`24..34`). Kvůli tomu se v čtečce jako součást výkladu o umlčování démonů zvýrazňovaly i verše `Mk 1,26–33` (včetně uzdravení Petrovy tchyně).
   - Do rozhraní `BibleDifficultPassage` (`src/types/bible.ts`) přidáno volitelné pole `verseRanges?: Array<{ start: number; end: number }>`.
   - V `src/utils/bibleUtils.ts` doplněny funkce `getDifficultPassageRanges()` a `isVerseInDifficultPassage()`, které respektují nespojité podrozsahy v `findDifficultPassageForVerse()` i `findDifficultPassageStartingAtVerse()`.
   - V `mk-1-diff-tajemstvi` nastaveno `verseRanges: [{ start: 24, end: 25 }, { start: 34, end: 34 }]`, takže verše `1,26–33` se již do této pasáže nezahrnují.

3. **Přesah `Mk 16,8–20` (`mk-16-diff-zaver`) přes dvě perikopy:**
   - Funkce `findDifficultPassagesInPericope()` dříve filtrovala výhradně podle `dp.pericopeId === pericopeId`. Nejasné místo `mk-16-diff-zaver` (rozsah `Mk 16,8–20`) proto sice sedělo na `mk-16-9-20`, ale v souvisejících odkazech perikopy `mk-16-1-8` (kde leží verš `16,8`) chybělo.
   - Funkce nyní zahrnuje i pasáže, které s verši dané perikopy mají neprázdný průnik (`isVerseInDifficultPassage`).

### 1.4 Chyba zobrazení uvozovek v UI (`BibleReaderView.tsx` a `bibleUtils.ts`)

- V záložce **Uložené věty** se text verše obaloval natvrdo jako `„{item.text}“`. Pokud verš uvozovkami již začínal nebo končil (např. `Mt 11,28`, začátek víceveršové řeči v `Mt 23,13`, či její závěr v `Mk 1,8`), vznikaly zdvojené uvozovky `„„...` nebo `...““`.
- Řádek v `BibleReaderView.tsx` byl upraven na `{formatVerseQuote(item.text)}` a samotná funkce `formatVerseQuote()` v `bibleUtils.ts` byla zpřesněna tak, aby vyhodnocovala počty úvodních a koncových uvozovek i u hranic víceveršových řečí – u všech 1 749 veršů tak nikdy nevzniknou zdvojené uvozovky.

---

## 2. Zdokumentované vady původního textu evangelií (záměrně ponecháno)

Při kontrole všech 1 749 veršů byly nalezeny zjevné pozůstatky OCR přepisu z tištěného vydání Sýkora–Hejčl (1947). Protože zadání výslovně zakazuje měnit původní text evangelií, zůstávají v `verses[].text` nedotčeny a slouží zde jako přehled pro případnou budoucí textovou korekturu:

1. **Useknuté nebo neúplné verše:**
   - `Mt 14,17` – chybí slova uvozující Ježíšovu odpověď (*„...dvě ryby.“ řekl jim: „Přineste mi je sem.“*).
   - `Mt 19,4` – verš končí uprostřed věty (*„On jim odpověděl: „Což jste nečetli,“*).
   - `Mt 21,18` – useknuté slovo na konci (*„Ráno pak vraceje se do města zlačně“*).
   - `Mt 22,16` – chybí začátek verše (*„že jsi pravdomluvný...“*).
   - `Mk 6,44` – useknutý konec bez počtu mužů (*„Bylo pak těch, kteří“*).
   - `Mk 14,45` – useknuto oslovení (*„...přistoupil a řekl: „Mistře“*).
2. **Posunuté hranice veršů a zdvojené věty:**
   - `Mt 5,16–17` – závěr `Mt 5,16` je zopakován na začátku `Mt 5,17`.
   - `Mt 7,10–12` – závěr otázky z `Mt 7,10` přetéká do `7,11`; `7,11` obsahuje Zlaté pravidlo a `7,12` končí samotným *„neboť to jest zákon i proroci.“*.
   - `Mt 23,1–2` – roztržené slovo *„asedli“* na začátku `23,2`, neúplná *„stolicí Mojžíšovu“* v `23,1`.
   - `Mt 24,39–40` – věta o dvou na poli je vložena již na konec `24,39` se zkomoleninou *„vzata je den zanechán“* a znovu opakována v `24,40`.
   - `Mt 25,15–16` – roztržené *„jiném u jednu“* a přelití *„Hned (pak)“* z `25,16` na konec `25,15`.
   - `Mt 27,11–12` – věta *„Ježíš mu řekl: „Ty to pravíš.““* se objevuje jak na konci `27,11`, tak na začátku `27,12`.
3. **Redakční nadpisy z tištěné Bible vklíněné do konce veršů:**
   - `Mt 14,23` (*„...Ježíš kráčí po jezeře, uzdravuje nemocné.“*)
   - `Mt 16,28` (*„...Proměnění Páně, uzdravení náměsíčníka.“*)
   - `Mt 21,27` (*„...Podobenství o dvou synech.“*)
   - `Mt 21,32` (*„...Podobenství o vinařích.“*)
   - `Mt 25,46` (*„...Pán Ježíš předpovídá znovu svou smrt. Velerada se radí o jeho záhubě.“*)
   - `Mk 12,44` (*„...Pán Ježíš předpovídá zkázu Jerusalema a konec světa.“*)
   - `Mk 14,11` (*„...Poslední večeře.“*)
4. **OCR záměny slov a interpunkce:**
   - `Mt 3,15` (*„správnost“* místo *„spravedlnost“*), ojedinělé rozdělené slabiky a liché uvozovky při přímé řeči přes hranice veršů.

---

## 3. Zkušenosti a doporučení pro další vývoj

1. **Samotné strukturální testy nestačí:**
   Dosavadní `bibleUtils.test.ts` ověřovaly správný počet veršů (1 071 Mt / 678 Mk), absenci číslic a existenci `dp.pericopeId` v seznamu perikop. Tím však uniklo, že `mt-12-diff-jonas` pokrýval i verše cizí perikopy (`12,31–37`), nebo že `mk-1-diff-tajemstvi` označoval `Mk 1,26–33`. Nově doplněné testy již hlídají i průnik s primární perikopou, podrozsahy `verseRanges` a přesahy mezi perikopami.
2. **Nespojité rozsahy navrhovat v datovém modelu od začátku:**
   Jakmile lidský popis pasáže zní *„Mk 1,24–25 a 1,34“*, jednoduchá dvojice `verseStart` / `verseEnd` je sémanticky ztrátová. Volitelné pole `verseRanges` zachovává zpětnou kompatibilitu a zároveň brání falešným zvýrazněním uprostřed kapitoly.
3. **Automaticky křížově kontrolovat citáty ve výkladech proti zobrazeným veršům:**
   Když se výklad odvolává na konkrétní číslo verše nebo doslovnou citaci v uvozovkách (např. *„v 12. verši“* u `Mt 7` nebo *„odbudi ji“* u `Mt 15`), vyplatí se při změně dat spouštět jednoduchou kontrolu, zda citovaný úryvek skutečně leží v uvedeném verši.
4. **Při budoucím OCR importu oddělovat paratext od veršového textu:**
   Před dalším zpracováním tištěných předloh je vhodné předem detekovat bezslovesné jmenné nadpisy za ukončenou přímou řečí (`." Podobenství o...`), zkontrolovat vyváženost uvozovek přes po sobě jdoucí verše a hlídat useknuté věty nekončící koncovou interpunkcí.
5. **Jednotné formátování v UI i pomocných funkcích:**
   Pokud již existuje čistá pomocná funkce (`formatVerseQuote`), měla by ji využívat všechna místa UI (nejen prompt builder, ale i seznam uložených vět). Duplicitní ruční obalování řetězců vede ke zdvojeným uvozovkám.

---

> **Navazující implementace:** Doplnění zbývajících dvou evangelií (**Lukáš** `Lk 1–24`, **Jan** `Jan 1–21`) podle těchto pravidel je zdokumentováno v [`EVANGELIA_LUKAS_JAN.md`](./EVANGELIA_LUKAS_JAN.md).

