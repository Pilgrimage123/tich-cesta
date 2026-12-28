# Implementace evangelií podle sv. Lukáše a sv. Jana

> Zpráva o doplnění zbývajících dvou evangelií — **Lukáš** (`lk`, 24 kapitol, 1 151 veršů) a **Jan** (`jn`, 21 kapitol, 880 veršů) — ve shodné architektuře a s uplatněním všech zásad ze zprávy [`AUDIT_A_ZKUSENOSTI.md`](./AUDIT_A_ZKUSENOSTI.md).
>
> **Závazná zásada:** Stávající texty evangelií podle **Matouše** a **Marka** (`verses[].text`) zůstaly **nedotčeny**. Pro Lukáše a Jana byl převzat autentický český překlad **Sýkora–Hejčl (1947)** bez parafrází či modernizace archaismů.

---

## 1. Přehled všech čtyř evangelií v aplikaci

| Evangelium | ID | Zkratka | Kapitoly | Verše | Perikopy | Nejasná místa |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Matouš | `mt` | `Mt` | 28 | 1 071 | — | 32 |
| Marek | `mk` | `Mk` | 16 | 678 | — | 30 |
| **Lukáš** | `lk` | `Lk` | **24** | **1 151** | **110** | **19** |
| **Jan** | `jn` | `Jan` | **21** | **880** | **55** | **15** |
| **Celkem** | — | — | **89** | **3 780** | — | **96** |

> *Poznámka k číslování `Jan 6` (880 vs. 879 veršů):* Tištěný překlad Sýkora–Hejčl (1947) následuje **Vulgátu Clementinu**, která v 6. kapitole Janova evangelia rozděluje vyprávění na **72 veršů** místo běžných 71 (celkový počet veršů v Janovi je tak **880**). Tento rozdíl je transparentně vysvětlen přímo v aplikaci v záložce nejasných míst (`jn-6-diff-72`: *„Proč má 6. kapitola v tomto překladu 72 veršů místo běžných 71?“*).

---

## 2. Zdroj textu, OCR čištění a zachování věrnosti

- **Zdroj:** Digitalizované tištěné vydání *Nový Zákon* Sýkora–Hejčl (1947, `CSNoZaSykHej1947-OCRp.pdf`, knihovna *Libri Nostri*).
- **Modulární rozložení dat:**
  - `src/data/luke/chapters1to6.ts`, `chapters7to12.ts`, `chapters13to18.ts`, `chapters19to24.ts` → exportováno přes `src/data/lukeBibleData.ts`
  - `src/data/john/chapters1to6.ts`, `chapters7to12.ts`, `chapters13to21.ts` → exportováno přes `src/data/johnBibleData.ts`
- **Hlavní opravy OCR přepisu (bez zásahu do významu či staročeštiny předlohy):**
  1. **Záměny znaků a chybějící okraje PDF:**
     - Opraveno `svčtlo → světlo`, `Jerusalemč → Jerusalemě`, `dzemě → do země`, `Leběí → Lebčí`, `netaněili → netančili`, `šlí → šli`, `P.ravil: → Pravil:`.
     - V **`Jan 21,17`** chyběla na konci řádku OCR vrstvy na okraji stránky slova `mé.“` (věta končila `„Pasiž ovce`). Doplněno jako `„Pasiž ovce mé.“` v souladu s paralelními verši `Jan 21,15–16`.
  2. **Roztržené slabiky, kerningové mezery a prohlížečová kontrola (celkem 105 přesných oprav ve dvou průchodech):**
     - Opraveny klíčové OCR záměny odhalené při čtení živých kapitol v prohlížeči: `u Boba → u Boha` (`Lk 1,37`), `pam čtliv → pamětliv` (`Lk 1,54; 1,72`), `v Beta mi → v Betanii` (`Jan 1,28`), `poslán by → poslán byl` (`Lk 1,26`), `odešl s chvatem → odešla s chvatem` (`Lk 1,39`), `všestém → v šestém` (`Lk 1,36`), `pro ro k → prorok` (`Lk 20,6; Jan 1,25`), `‚Vpravdě → „Vpravdě` (`Jan 21,18`).
     - Sjednoceny zjevné OCR rozpady slov jako `O dp o věděv → Odpověděv`, `O dp o věděl → Odpověděl`, `člo věk(a/u) → člověk(a/u)`, `přijím á → přijímá`, `příjem ný → příjemný`, `chrá mě → chrámě`, `vystu povati → vystupovati`, `pok řtíti → pokřtíti`, `niko ho → nikoho`, `u stra šeni → ustrašeni`, `v do mě svém → v domě svém`, `pra vím → pravím`, `tom to → tomto`, `tom u → tomu`, `ně mu → němu`, `svý mi → svými`, `mís to → místo`, `dav še → davše`, `Ho den → Hoden`, `Třtin u → Třtinu`, `stolu je → stoluje`, `milu je → miluje`, `přikazu je → přikazuje`, `neodí val → neodíval`, `přisluho vateli`, `Theo file`, `před pisy`, `po kyvoval`, `lidm i`, `ženam i`, `dítkam i`, `Na zaret`, `po věděny`, `trůn u`, `potom stvem`, `je jí`, `tabul ky`, `na šemu`, `na po čátku`, `israelské ho`, `Pojď te`, `zů stali`, `Půjdem e`, `do mo ře`, `ne odvážil`, `ne chceš`, `sm rtí`, `tím to`, `neum ře`, `svěde tví`.
     - Opraveny chybějící mezery za interpunkcí (`Mistře,pověz`, `Díme-li,S nebe‘`, `však,Od lidí‘`, `?,Otče,`, `ty?“A`, `nevěří.“Věděl`) a přebytečné mezery `(s ním ) → (s ním)`, `(o tom ) → (o tom)`.
     - Opraveno zdvojené slovo v komentáři `Jan 21,17`: *„je toto je základní biblický text“* → *„je toto základní biblický text“*.
     - **Hloubkový audit a čištění zbývajících OCR vad (dalších 185 přesných oprav, celkem 290):**
       - Záchyt záměn písmen a rozpadlých vlastních jmen: `nehude → nebude` (`Jan 7,27`), `ftkou → Řkou` (`Jan 16,29`), `oběana → občana` (`Lk 15,15`), `(tém čř) → (téměř)` (`Lk 5,7`), `prav div č“ → pravdivě“` (`Jan 3,33`), `Sam aritán* → Samaritán*`, `Jerusalem ských → Jerusalemských`, `A braha movým → Abrahamovým`, `Jakubo vým → Jakubovým`, `Mojží šův → Mojžíšův`, `Na zareta → Nazareta`, `zaproroka → za proroka`, `napluh → na pluh`, `opětvás → opět vás`, `ježíš → Ježíš`, `obl hán → obléhán`, `Přib liž o v a lse → Přibližoval se`, `co se mna týká → co se mne týká`, `vzal roucha jeho a učinili → vzali roucha jeho a učinili`, `sousedu → sousedů`, `Na rodili se → Narodil se`, `ó blá hoví → Ó bláhoví`.
       - Doplněno spojení všech detekovaných kerningových rozpadů (`Přik á zán í`, `V e šk e ré`, `km e ne`, `usm rtiti` ×5, `Nem ají`, `zkoum ati`, `um íte`, `nem ete`, `přijm ete`, `přijím ati`, `nezlom íte`, `šarla tové`, `pří buzný`, `přítel kyně`, `drachm u`, `pokrm u/y`, `Písm a/u`, `vdo vou`, `Nevychá zela`, `modlit bami`, `dru žině`, `napo mínal`, `ká rán`, `Jorim ův`, `neuvěři telné`, `přím ořské`, `Mlá denče`, `způso bilý`, `polo mrtvá ho`, `zabrá nili`, `vrch nostem`, `ke stoluje → ke stolu je`, `přechá zeje`, `svě řeno`, `tís něn`, `zproš těna`, `vzác nější`, `od platy`, `prom arnil`, `jem né`, `neob hájí`, `zba vena`, `kam ene`, `navští vení`, `sy nagog`, `přem ýšleti`, `dobro dinci`, `doho dil`, `ocit nuv`, `sm rtelné`, `usta vičně`, `postave no`, `dou fáte`, `poslou chat`, `odtam tud`, `pše ničné`, `vyobco váni`, `od ložil`, `nam očenou`, `dom nívati`, `zárm utek`, `ne odejme`, `nepra víš`, `chrám u`, `milo srdný`, `pro roků/u`, aj.).
       - Po opravách potvrzeno `0` osamělých jednopísmenných OCR zbytků, `0` mezer uvnitř závorek, `0` mezer před interpunkcí, `0` chybějících mezer za interpunkcí, `0` záměn `č↔ě` a `0` zbytkových slepených slov v kontrolním skenu.
       - *Poznámka ke 4 řádkům „Sýkorova poznámka:“ v `Mark 1–2`:* Ponechány beze změny, protože text poznámky je uveden přímo v daném odstavci (nejde o odkaz na skrytou poznámku pod čarou).
  3. **Chyba s regulárním výrazem `\b` a českou diakritikou (lekce do budoucna):**
     - V JS regulárním výrazu `\b` nefunguje správně na hranicích slov s diakritikou (`ť`, `ž`, `ď`, `ň`), což při dřívějším pokusu omylem spojovalo mezery typu `neboť zákon` nebo `když se`. Opraveno pomocí Unicode lookaroundů (`(?<![A-Za-zÁČĎÉĚÍŇÓŘŠŤÚŮÝŽáčďéěíňóřšťúůýž])`) a ověřeno na celém korpusu.
  4. **Nulový zbytkový šum ve všech 3 780 verších:**
     - Automatický test potvrzuje `0` číslic, `0` zbytkových OCR symbolů (`[*°®^\\/<>|=~@#$%&+]`) a korektní chování `formatVerseQuote()` bez zdvojených uvozovek u všech **3 780 veršů**.

---

## 3. Uplatnění pravidel z `AUDIT_A_ZKUSENOSTI.md`

- **Souvislost `difficultPassages` s perikopami:** Každé nejasné místo u Lukáše (19) i Jana (15) má neprázdný průnik se svou primární `pericopeId`, platné hranice veršů a plný teologický výklad v katolické tradici.
- **Žádné odkazy na nezobrazené poznámky pod čarou:** Komentáře neodkazují na skryté poznámky, nýbrž výslovně pracují se zobrazeným zněním a kontextem perikop.
- **Jednotné citace a uvozovky:** Všechny uložené věty ze všech čtyř evangelií používají `formatVerseQuote()` a `getBookShortName()` (`Mt`, `Mk`, `Lk`, `Jan`).
- **UI pro 4 evangelia (`BibleReaderView.tsx`):**
  - Přepínač `Výběr evangelia` dostal `flex-wrap` pro čisté zalamování na mobilu bez horizontálního přetečení.
  - Záložka `Nejasná místa` používá správný 6. pád pro všechna 4 evangelia (*v Matoušově / Markově / Lukášově / Janově evangeliu*).

---

## 4. Propojené soubory a ověření

- **Nové datové moduly:** `src/data/luke/*.ts`, `src/data/lukeBibleData.ts`, `src/data/john/*.ts`, `src/data/johnBibleData.ts`.
- **Upravené soubory aplikace:**
  - `src/data/gospelsData.ts` — registrace `lk` a `jn` v `GOSPEL_BOOKS`.
  - `src/utils/bibleUtils.ts` — zkratky `'lk' -> 'Lk'` a `'jn' -> 'Jan'` v `getBookShortName()`.
  - `src/components/BibleReaderView.tsx` — zalamování přepínače evangelií (`flex-wrap`) a lokativy v záložce nejasných míst.
  - `src/utils/bibleUtils.test.ts` — rozšířeno na všechna 4 evangelia (89 kapitol, 3 780 veršů, 96 nejasných míst).
- **Výsledek automatických testů (`node:test`):** `20 / 20` úspěšných testů (`bibleUtils.test.ts`, `dateUtils.test.ts`, `notificationPlanner.test.ts`).
- **Závěr z procesu:** Při OCR importu starých českých tisků je užitečné po hlavním čištění spustit ještě cílenou detekci: (a) chybějící mezery za interpunkcí, (b) krátké roztržené přípony/slabiky za mezerou (`á`, `ný`, `ho`, `mu`, `mě`, `je`), (c) časté kerningové zápisy typu `O dp o věděv`, `člo věk` a (d) vždy používat Unicode hranice slov místo `\b`.
