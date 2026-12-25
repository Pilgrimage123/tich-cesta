# Podněty pro další rozvoj aplikace **Tichá cesta**

> Třístránkový strategický a produktový návrh pro další vývoj katolického denního průvodce **Tichá cesta**.
> Všechny návrhy vycházejí ze současného stavu projektu (Fáze 1–2: sdílený webový náhled i Expo aplikace, vrstvený věnec s 24 ozdobami a 4 svíčkami, audio přehrávač s offline cache a podmíněné ranní/večerní připomínky) a drží jeho základní étos: **klid, ticho, bez reklam, bez žebříčků, bez streak tlaku** (*„zmeškaný den není selhání“*).

---

<!-- STRANA 1 -->

# Strana 1: Duchovní obsah, liturgický rok a modlitební rytmus

Současný model v `seasonData.ts` pracuje s ukázkovým 7denním obdobím (`Po–Ne`). Největší přidanou hodnotu pro věřícího přinese proměna z „jednoho týdne“ na skutečného celoročního průvodce, který přirozeně dýchá s liturgií církve.

## 1.1 Celý liturgický rok místo jednoho období

- **Strukturované roční doby (Seasons):** Připravit katalog období s vlastním názvem, barevným akcentem, počtem dnů a symbolem pokroku:
  - **Advent** (4 týdny — adventní věnec se 4 svíčkami a 24 ozdobami, rorátní témata).
  - **Vánoční doba** (do Křtu Páně — postavy do betléma nebo rozsvěcené hvězdy).
  - **Doba postní** (40 dnů — postupně kvetoucí větvička, kamínky na cestě ke kříži či křížová cesta; zvýrazněné postní pátky a neděle).
  - **Velikonoční triduum a doba velikonoční** (50 dnů — paškál, světlo a radostné žalmy; možnost přepnout tón textů z tichého ztišení na vděčnost).
  - **Mezidobí a tematické cykly** (např. *Týdny s blahoslavenstvími*, *Měsíc vděčnosti*, *Příprava na zpověď*, *Letní zpomalení*).
- **Automatický výběr období podle data:** Aplikace sama nabídne aktuálně probíhající liturgickou dobu, zároveň ale uživateli dovolí v klidu zůstat v rozjetém tematickém cyklu (např. když si někdo zvolí 9denní novénu).
- **Respekt k vlastním svátkům a nedělím:** V `DayEntry` rozšířit příznak `isMajorDay` o typ slavnosti (neděle, slavnost, svátek, památka), včetně liturgické barvy (fialová, bílá, červená, zelená, růžová pro *Gaudete* a *Laetare*) — jen jako velmi jemný akcent, nikoli pestrá duha.

## 1.2 Propojení s denním Božím slovem a tradicí církve

- **Denní čtení a jedna věta z evangelia:** Kromě odkazu na *Liturgie.cz* umožnit krátkou přímou citaci dnešního verše (tzv. *verš dne* na kartě výzvy) a sjednocené odkazy na český překlad Písma, katechismus (KKC) nebo litanii.
- **Světec dne — stručně a lidsky:** Ne encyklopedický životopis, ale jedna věta svědectví a jedna konkrétní inspirace (např. u sv. Terezie z Lisieux: *„Dnes udělej jednu maličkost s větší láskou“*).
- **Svatopisec / patron období:** Možnost zvolit si na začátku postu či adventu krátkou přímluvnou modlitbu k patronovi nebo svému vlastnímu úmyslu, na který uživatel během období pamatuje.
- **Stupeň hloubky podle času uživatele:** U každého dne nabídnout tři jemné úrovně bez nátlaku:
  1. *Minutka* (jedna věta + krátká prosba),
  2. *Běžný krok* (současná výzva dne),
  3. *Do hloubky* (celé zamyšlení, audio, odkaz na Písmo).

## 1.3 Ranní a večerní duchovní rytmus (ignaciánské *Examen*)

Dnešní `notificationPlanner.ts` už umí podmíněně zrušit večerní připomínku po splnění výzvy. Tento technický základ lze duchovně obohatit:

- **Ranní ztišení (30–60 s):** Jedna otázka na začátek dne (*„S jakým postojem dnes vycházím?“*) a možnost jedním klepnutím potvrdit tichý úmysl dne.
- **Večerní ohlédnutí (*Examen*) v 5 krocích:** Jemný průvodce před spaním i pro dny, kdy uživatel výzvu nestihl — **ne jako výčitka**, ale jako milosrdné odevzdání dne (1. Děkuji za to, co bylo dobré · 2. Kde jsem dnes byl blízko Bohu · 3. Kde jsem ztratil klid · 4. Prosím o odpuštění · 5. Krok pro zítřek).
- **Nedělní rekapitulace bez čísel:** Na konci týdne žádné „splnil jsi 71 %“, ale vlídný souhrn: tři krátké momenty, které si uživatel během týdne poznačil, a jedna věta povzbuzení do nového týdne.

## 1.4 Osobní duchovní deník a pokladnice vět

- **Soukromá poznámka ke dni:** Volitelné textové pole přímo v `ReflectionView` / `reflection/[dayId].tsx` uložené výhradně lokálně v zařízení (nikam se neodesílá). Vhodné pro větu z evangelia, jméno člověka v modlitbě nebo večerní poděkování.
- **Pokladnice oblíbených vět:** Tlačítko *„Uložit si tuto větu“* u zamyšlení nebo vybrané pasáže. Časem vznikne tichá osobní sbírka duchovních podnětů, ke které se dá vracet v těžkých dnech.
- **Příprava ke svátosti smíření:** Jednoduchý, vlídný checklist a zpytování svědomí podle kategorií (`vztahy`, `modlitba`, `služba`, `ticho`) — možnost smazat poznámky po zpovědi jedním klepnutím.
- **Export osobního období:** Export vlastních poznámek z adventu či postu do čistého PDF nebo Markdown souboru pro uchování či rozhovor s duchovním doprovázečem.

## 1.5 Modlitební nástroje a skutečné audio zamyšlení

- **Časovač ticha (*Silent Prayer Timer*):** Minimalistický časovač (3, 5, 10, 15, 20 minut) s jemným úvodním a závěrečným zvukem zvonku či tibetské mísy (volitelně vypnutelné), bez běžících sekund pro větší klid.
- **Průvodce *Lectio Divina*:** Krok za krokem vedený režim (čtení → rozjímání → modlitba → spočinutí v tichu) přímo nad textem nedělního evangelia.
- **Novény a růženec v kapse:** Přehledné 9denní novény před velkými svátky a jednoduchý průvodce růžencem (včetně tajemství dne a krátkých úvah k desátkům).
- **Profesionální evoluce audia (`AudioPlayer.tsx`):**
  - Nahradit testovací soubory (`SoundHelix`) autentickými českými nahrávkami (režie hlasu, klidné tempo, 2–3 vteřiny ticha na úvod i závěr).
  - **Zapamatování pozice poslechu** pro každý den zvlášť (uživatel se vrátí přesně tam, kde skončil).
  - **Časovač vypnutí (sleep timer 10 / 20 / 30 min)** pro poslech před spaním s plynulým ztišením.
  - **Ovládání ze zamykací obrazovky a Bluetooth** (název zamyšlení, autor, obálka období).
  - **Textový přepis audia (transcript)** pro neslyšící nebo poslech v tichém prostředí (vlak, čekárna).

---

<!-- STRANA 2 -->

# Strana 2: Komunita, pastorační přínos, UX a vizuální kvalita

Aby aplikace zůstala věrná své síle (jednoduchosti a tichu), musí se případné komunitní a vizuální novinky přidávat velmi opatrně. Cílem není vytvořit další sociální síť, ale nabídnout jemné nástroje pro farnosti, rodiny a ty, kdo chtějí kráčet v tichém společenství.

## 2.1 Tichá společenství a podpora farností

- **Sdílené cesty bez porovnávání:** Možnost připojit se přes jednoduchý kód či odkaz ke společnému období farnosti, společenství mládeže, manželů nebo skupiny připravujících se na biřmování. Všichni čtou stejnou výzvu dne, ale **neexistuje žádný seznam, kdo splnil víc a kdo méně**.
- **Zeď modlitebních úmyslů:** Velmi střídmý prostor pro sdílení krátké prosby (anonymně nebo křestním jménem) s jediným tlačítkem **„Nesu to v modlitbě“**. Žádné komentáře, emotikony ani lajky. Úmysl po 14 dnech sám zmizí nebo jej autor poděkováním uzavře.
- **Tichá přítomnost:** Místo jmenného přehledu pouze klidná věta typu *„Dnes se k tomuto ztišení připojilo i několik dalších ve vaší farnosti“* (nebo bez čísel — jen *„Kráčíme v tom společně“*).
- **Rodinný a dětský režim:** U každé denní výzvy přepínač *„Rodinná varianta“* — krátká otázka ke společné večeři, jednoduchý dobrý skutek pro děti nebo odkaz na tisknutelný obrázek k vybarvení (adventní kalendář, postní stezka).
- **Režim pro páry a manžele:** Společný večerní impuls (jedna otázka pro krátký rozhovor nad čajem) bez nutnosti propojovat účty.

## 2.2 Vizuální a smyslová evoluce (`ProgressVisual.tsx`)

Komponenta `ProgressVisual.tsx` už je připravená na vlastní vrstvy přes `customAssets`. To otevírá prostor pro výraznou autorskou identitu:

- **Ručně ilustrované sezónní motivy:** Spolupráce s českým ilustrátorem na akvarelových či dřevořezových vrstvách (`assets/progress/`) — adventní věnec s přirozeným táním svíček, olivová větvička v postu, rozsvěcené hvězdy o Vánocích, paškál a polní kvítí o Velikonocích.
- **Jemná animace a haptika bez gamifikace:**
  - Pozvolné rozsvícení plamene a teplé záře při splnění neděle (respektující systémové nastavení *omezit pohyb / `prefers-reduced-motion`*).
  - Volitelný velmi tichý akustický detail (např. jemné cvaknutí či tón zvonu při vstupu do modlitebního režimu).
- **Autorská česká typografie:** Přibalit lokální serifové písmo s bezchybnou českou diakritikou (např. *Lora*, *Newsreader* nebo *Source Serif 4*) přes `expo-font` a vyladit kontrast i délku řádků (60–65 znaků) pro klidné večerní čtení.
- **Volitelný noční režim bez modrého světla:** Kromě současné hluboké noční modré (`#0E1A2B`) nabídnout čistě tmavý OLED / „noční svíčka“ režim s tlumeným teplým textem pro čtení v posteli bez oslnění partnera.

## 2.3 Přístupnost, senioři a širší použitelnost

Katolická aplikace může mít velkou uživatelskou skupinu mezi staršími věřícími i mladými rodinami:

- **Nastavitelná velikost písma v aplikaci:** Jednoduchý přepínač *Malé / Střední / Velké / Extra velké* (respektující i systémové škálování Dynamic Type / Font Scale), zvláště pro kartu výzvy a detail zamyšlení.
- **Plná podpora čteček obrazovky (TalkBack / VoiceOver):** Detailní hlasový popis věnce, smysluplné seskupení dní v `WeekStrip`, jasně popsané ovládací prvky audio přehrávače a správné pořadí fokusu.
- **Režim pro slabozraké a vysoký kontrast:** Volitelný profil se zesílenými okraji, vyšším kontrastem sekundárních textů a bez průhledností/rozostření.
- **Sdílení hezké citace jako obrázku:** Diskrétní export jedné věty dnešního zamyšlení na čistém krémovém nebo nočním pozadí (pro poslání blízkému přes SMS/WhatsApp bez vodoznaků a křičící reklamy).
- **Jazyková připravenost:** Připravit extrakci textů do `i18n` slovníků — nejbližší přirozený krok je **slovenština** (téměř shodná liturgická tradice i společné pastorační projekty), později angličtina a polština.

## 2.4 Widgety na plochu a snadný vstup bez hledání

- **Android a iOS widget na domovskou obrazovku:**
  - *Malý widget:* Datum + jedna věta dnešní výzvy (a jemná zlatá tečka po splnění).
  - *Střední widget:* Téma dne, stav rozsvícení týdenní svíčky a tlačítko pro okamžité spuštění audio zamyšlení.
- **Rychlé akce na ikoně aplikace (App Shortcuts):** *„Dnešní výzva“*, *„Pustit audio“*, *„5 minut ticha“*.
- **Odkaz pro sdílení konkrétního dne (Deep Links):** Po kliknutí na odkaz z farního newsletteru nebo e-mailu se rovnou otevře detail správného dne v aplikaci (`/reflection/[dayId]`).

## 2.5 Redakční zázemí a správa obsahu (CMS)

Pokud má aplikace růst obsahově bez nutnosti vydávat novou verzi pro každou opravu překlepu:

- **Oddělení obsahu od kódu:** Přesunout data z `seasonData.ts` do verzovaných statických JSON souborů (hostovaných např. na GitHub Pages / Cloudflare R2 / jednoduchém CMS jako Directus či Sanity).
- **Redakční šablona a kontrola kvality:** Pro kněze a autory zamyšlení jednoduché rozhraní s náhledem přesně tak, jak karta vypadá v mobilu, počítadlem doporučené délky výzvy (aby zůstala krátká a splnitelná) a kontrolou funkčnosti všech vložených odkazů.
- **Tichá aktualizace v pozadí:** Aplikace si jednou denně ověří, zda vyšlo novější vydání období (`version` / `ETag`), a pokud ne, zůstává 100 % na lokální kopii.
- **Redakční proces s pastorálním dohledem:** Přidat pole `author` (jméno autora zamyšlení), `reviewedBy` / `nihilObstat` (volitelná poznámka o schválení pro větší důvěru uživatelů) a zdroj citace.

---

<!-- STRANA 3 -->

# Strana 3: Technická architektura, spolehlivost, distribuce a roadmapa

Stávající projekt má čistou servisní vrstvu (`IStorageService`, `notificationPlanner.ts`, `offlineAudioService.ts`), která dává výborný základ pro škálování bez nutnosti přepisovat celou aplikaci. Následující kroky zajistí, aby vše fungovalo spolehlivě na reálných telefonech i v delším časovém horizontu.

## 3.1 Sjednocení webu a Expo aplikace (eliminace duplicit)

V současné struktuře se část logiky (`seasonData`, `dateUtils`, `notificationPlanner`, typy) udržuje paralelně ve `/src` i v `/expo-app/src`.

- **Sdílený modul (`packages/shared` nebo monorepo):** Vytvořit jediný zdroj pravdy pro TypeScript typy, čisté plánovací funkce, datové modely i jednotkové testy. Webový náhled i Expo aplikace pak importují stejný kód bez rizika tichého rozchodu chování.
- **Rozšíření automatických testů (`node:test`):** Navázat na existující `dateUtils.test.ts` a `notificationPlanner.test.ts` testy pro:
  - přechod přes **letní a zimní čas (DST)** a změnu časového pásma při cestování,
  - přestupný rok a přechod roku (Vánoční doba přes Silvestra),
  - **delší než 7denní období** (např. 40 dní postu),
  - migraci uložených dat mezi verzemi (`progress:v1` → `v2`).
- **Kontrola odkazů v CI:** Jednoduchý skript ověřující, že externí odkazy v datech (`pastorace.cz`, `liturgie.cz`, `bible.com`, `cirkev.cz`, `vaticannews.va`) nevrací chybu 404.

## 3.2 Notifikace v reálném provozu (Android & iOS)

- **Přechod z Expo Go na Development Build (EAS Build):** Nutný krok pro plně spolehlivé lokální notifikace, přehrávání audia na pozadí, widgety a vlastní ikony.
- **Klouzavé plánování (*Rolling Window*) kvůli limitu iOS:** iOS omezuje počet současně naplánovaných lokálních notifikací na **64**. Pro 40denní půst (ranní + večerní = 80 oznámení) musí `notificationService.ts` plánovat vždy jen nejbližších **14 dnů dopředu** a rozvrh obnovovat při každém otevření aplikace.
- **Akční tlačítka přímo v notifikaci:** Možnost označit denní krok jako splněný nebo otevřít audio zamyšlení přímo z notifikační lišty bez nutnosti procházet celou obrazovku.
- **Průvodce omezením baterie na Androidu:** U zařízení Xiaomi, Samsung či Huawei přidat do nastavení klidnou nápovědu, co nastavit, aby systém neblokoval ranní připomínky.
- **Volitelné ztišení během mše / neděle:** Nastavení tzv. *tichých hodin* nebo respektování nedělního rytmu (např. večerní připomínku v neděli poslat jen jako vlídné ztišení na závěr týdne).

## 3.3 Robustní offline režim, audio CDN a výkon

- **Vlastní audio hosting s podporou CORS:** Přesunout produkční MP3 na vlastní úložiště (např. Cloudflare R2 nebo Bunny CDN) s podporou `Accept-Ranges` (plynulé přeskakování v nahrávce) a hlavičkami CORS, aby stahování fungovalo bezchybně na webu i v mobilu.
- **Stahování pouze na Wi-Fi a automatický úklid:** V nastavení přidat volbu *„Stahovat nová období jen přes Wi-Fi“* a možnost automaticky odstranit audio soubory ze starších ukončených období (např. po 30 dnech), aby aplikace zbytečně nezabírala místo.
- **Ověření integrity a navázání stahování:** K nahrávkám doplnit kontrolní součet (`sha256`) a velikost v bajtech — ochrana proti poškozenému souboru při výpadku signálu ve vlaku.
- **Bezpečné zpracování odkazů a chyb:** V `RichTextWithLinks.tsx` povolit výhradně protokoly `https:` a `mailto:`, doplnit vlídné záchytné hlášky při výpadku sítě i při nekompatibilním souboru.

## 3.4 Ochrana soukromí a volitelná synchronizace

- **Režim bez účtu zůstává výchozí:** Uživatel se nikdy nesmí muset přihlašovat, aby mohl aplikaci plně používat.
- **Jednoduchá lokální záloha (JSON):** Export a import pokroku + poznámek do souboru (např. při změně telefonu), bez jakéhokoli serveru.
- **Dobrovolná cloudová synchronizace přes `IStorageService`:** Díky připravenému rozhraní `IStorageService` lze později jako volitelnou nadstavbu doplnit anonymní nebo účtovou synchronizaci (Apple / Google / e-mailový *magic link*) nad Firebase Firestore nebo Supabase — s důsledným oddělením soukromých deníkových poznámek (klientem šifrované zálohy) od veřejného obsahu.
- **Zero-tracking zásada:** Žádné reklamní SDK, žádné sledování chování třetích stran; případná diagnostika pádů pouze na bázi dobrovolného souhlasu a bez osobních identifikátorů.

## 3.5 Doporučená roadmapa (Fáze 3 → Fáze 5)

| Fáze | Hlavní cíl | Dopad | Náročnost | Konkrétní výstup |
| --- | --- | --- | --- | --- |
| **Fáze 3 — Skutečný obsah a mobilní kvalita** | Přechod z ukázky na použitelnou verzi pro první věřící | Vysoký | Střední | 1 celé reálné období (např. 40 dní postu nebo Advent) jako externí JSON, reálné MP3 na CDN, lokální serifový font, paměť pozice poslechu, *rolling window* pro notifikace, EAS build a testování přes TestFlight / Google Play Internal Testing |
| **Fáze 4 — Duchovní hloubka a denní návyk** | Proměna v každodenní osobní doprovod | Vysoký | Střední | Soukromý deník ke dni, pokladnice oblíbených vět, večerní *Examen*, časovač ticha, velikost písma, Android/iOS widget, sdílení webu a mob. balíčku (`packages/shared`), export zálohy JSON |
| **Fáze 5 — Společenství a celoroční ekosystém** | Dlouhodobá udržitelnost a pastorační přesah | Střední–Vysoký | Vyšší | Celý liturgický rok, farní/rodinné sdílené cesty bez žebříčků, tichá zeď modlitebních proseb, jednoduchý CMS pro editory, slovenština, volitelný cloud sync přes `IStorageService`, ručně ilustrované sezónní vrstvy věnce |

## 3.6 Udržitelnost, partnerství a vydání do obchodů

- **Etické financování bez reklam:** Aplikace může zůstat zcela zdarma bez paywallů pro modlitbu či Písmo — financování řešit skrze dobrovolný dar (tzv. *„Podpořit tvorbu“* v Nastavení), případně spolupráci s diecézemi, farnostmi či křesťanskými nadacemi.
- **Obsahová partnerství:** Navázat spolupráci s českými katolickými autory, řeholními společenstvími a projekty (*Pastorace.cz*, *Liturgie.cz*, *Radio Proglas*, *TV Noe*, *Církev.cz*, *signaly.cz*) — namísto vytváření všeho od nuly propojovat kvalitní český duchovní obsah do klidného prostředí.
- **Pilotní skupina před veřejným vydáním:** Otestovat jedno celé období s 20–50 lidmi různého věku (studenti, rodiny s dětmi, senioři) a sbírat jednoduchou zpětnou vazbu: *„Kdy ti appka pomohla se zastavit a kdy tě naopak rušila?“*
- **Připravenost pro App Store a Google Play:** Vytvořit zásady ochrany soukromí, jasné uvedení zdroje citací a biblických textů, přístupnostní popisky a klidné prezentační materiály bez přehnaných marketingových slibů.

---

*Dokument připraven pro další plánování projektu **Tichá cesta**.*
