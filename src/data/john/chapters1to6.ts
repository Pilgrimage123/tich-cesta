import type { BibleChapter } from '../../types/bible';

export const JOHN_BOOK_TITLE = 'Evangelium podle sv. Jana';
export const JOHN_TRANSLATION_NAME = "Překlad J. L. Sýkory a J. Hejčla (1947)";
export const JOHN_TRANSLATION_NOTE = "Klasický český katolický překlad podle latinské Vulgáty se zřetelem k řeckému textu (volné dílo). Komentáře jsou připraveny předem pro klidné offline čtení bez potřeby API.";

export const JOHN_CHAPTERS_1_TO_6: BibleChapter[] = [
  {
    "id": "jn-1",
    "bookId": "jn",
    "bookName": "Jan",
    "chapter": 1,
    "title": "Kapitola 1",
    "subtitle": "Prolog o vtěleném Slovu, svědectví Jana Křtitele a první učedníci",
    "translationName": "Překlad J. L. Sýkory a J. Hejčla (1947)",
    "translationNote": "Klasický český katolický překlad podle latinské Vulgáty se zřetelem k řeckému textu (volné dílo). Komentáře jsou připraveny předem pro klidné offline čtení bez potřeby API.",
    "pericopes": [
      {
        "id": "jn-1-1-18",
        "rangeLabel": "Jan 1,1–18",
        "title": "Prolog: Slovo se stalo tělem",
        "summary": "Evangelista Jan otevírá své evangelium majestátním hymnem: věčné Slovo (Logos), které bylo od počátku u Boha a bylo Bůh, se stalo tělem a přebývalo mezi námi, plné milosti a pravdy.",
        "context": "Prolog úmyslně odkazuje na první slova knihy Genesis („Na počátku“) a představuje vtělení Krista jako nové stvoření i završení starozákonní smlouvy.",
        "catholicTradition": "Z tohoto textu (Jan 1,14) vychází modlitba Anděl Páně i vánoční slavnost. Po staletí se prolog četl i jako „poslední evangelium“ na závěr každé mše svaté.",
        "lectioDivinaQuestion": "Žiji z vědomí, že věčné Boží Slovo vstoupilo až do všední křehkosti mého lidského života?",
        "prayerImpulse": "Věčné Slovo, které jsi se stalo tělem, osvěcuj moje temnoty a dej mi sílu stát se dítětem Božím.",
        "crossReferences": [
          "Gn 1,1",
          "Př 8,22–31",
          "Kol 1,15–20"
        ]
      },
      {
        "id": "jn-1-19-34",
        "rangeLabel": "Jan 1,19–34",
        "title": "Svědectví Jana Křtitele o Beránku Božím",
        "summary": "Jan Křtitel odmítá tituly Mesiáše, Eliáše i Proroka, vyznává se jako hlas volajícího na poušti a druhého dne ukazuje na Ježíše: „Ejhle, Beránek Boží, který snímá hříchy světa!“",
        "context": "Výraz „Beránek Boží“ spojuje velikonočního beránka z Exodu s trpícím služebníkem z Isaiáše 53, který nese viny mnohých.",
        "catholicTradition": "Janova slova „Hle, Beránek Boží...“ zaznívají těsně před svatým přijímáním v každé mši svaté.",
        "lectioDivinaQuestion": "Umím stejně pokorně jako Jan Křtitel ustoupit do pozadí a ukazovat lidem na Krista místo na sebe?",
        "prayerImpulse": "Beránku Boží, který snímáš hříchy světa, smiluj se nade mnou a daruj mi pokoj.",
        "crossReferences": [
          "Ex 12,3–13",
          "Iz 53,7",
          "Zj 5,6"
        ]
      },
      {
        "id": "jn-1-35-51",
        "rangeLabel": "Jan 1,35–51",
        "title": "První učedníci: „Pojďte a vizte“",
        "summary": "Ondřej s druhým učedníkem následují Ježíše, Petr dostává nové jméno Kéfas (Skála), Filip přivádí pochybujícího Natanaele a ten vyznává: „Ty jsi Syn Boží, král israelský!“",
        "context": "Ježíš nepřichází s teorií, nýbrž s pozváním k osobní zkušenosti: „Pojďte a vizte.“ Obraz andělů vystupujících a sestupujících na Syna člověka navazuje na Jákobův žebřík.",
        "catholicTradition": "Sled přivedení druhých — Jan vede Ondřeje, Ondřej Šimona, Filip Natanaele — ukazuje přirozenou cestu křesťanského svědectví: od přátelství k osobnímu setkání s Kristem.",
        "lectioDivinaQuestion": "Kdo v mém životě řekl „pojď a podívej se“ — a koho mohu k setkání s Kristem tiše pozvat já?",
        "prayerImpulse": "Pane Ježíši, ukaž mi, kde přebýváš, abych u Tebe mohl zůstat i v dnešním dni.",
        "crossReferences": [
          "Gn 28,12",
          "Mt 16,18",
          "Jan 20,28"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "jn-1-diff-slovo",
        "pericopeId": "jn-1-1-18",
        "verseStart": 1,
        "verseEnd": 14,
        "rangeLabel": "Jan 1,1–14",
        "questionTitle": "Co znamená věta „Slovo bylo u Boha a Bůh bylo Slovo“?",
        "shortHint": "Rozlišení osoby Slova a Otce při zachování jediné božské podstaty.",
        "paragraphs": [
          "Řecký originál říká pros ton theon („u Boha / tváří v tvář Bohu“) a kai theos én ho logos. Podstatné jméno Bůh bez členu před slovesem (theos) označuje božskou přirozenost, zatímco logos se členem vyjadřuje osobu Slova.",
          "Tím Jan brání oběma extrémům: na jedné straně Slovo není pouhým stvořením (má tutéž božskou přirozenost jako Otec), na druhé straně není totožné s osobou Otce (je „u Boha“, v živém vztahu s Otcem).",
          "Věčný Bůh tedy vstupuje do dějin v Ježíši Kristu („Slovo tělem učiněno jest“), aby nám pravdivě zjevil neviditelného Otce (v. 18)."
        ],
        "keyTakeaway": "Prolog je biblickým základem křesťanské víry v Nejsvětější Trojici i v pravé vtělení Božího Syna."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "text": "Na počátku bylo Slovo a Slovo bylo u Boha a Bůh bylo Slovo.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 2,
        "text": "To bylo na počátku u Boha.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 3,
        "text": "Všecky věci povstaly skrze ně a bez něho nepovstalo nic (z toho), co povstalo.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 4,
        "text": "V něm byl život a ten Život byl světlem lidí",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 5,
        "text": "a Světlo ve tmě svítí a tma ho nepojala.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 6,
        "text": "Vystoupil pak jeden člověk, byv poslán od Boha, jméno jeho bylo Jan;",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 7,
        "text": "ten přišel na svědectví, aby vydal svědectví o Světle, by všichni uvěřili skrze něho.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 8,
        "text": "On nebyl světlem, nýbrž přišel, aby svědectví vydal o Světle.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 9,
        "text": "Bylo však Světlo pravé, kteréž osvěcuje každého člověka přicházejícího na tento svět.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 10,
        "text": "Na světě byl a svět povstal skrze něj, ale svět ho nepoznal.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 11,
        "text": "Do vlastního přišel, a svoji ho nepřijali.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 12,
        "text": "Kolikokoli však ho přijali, dal jim moc státi se dítkami Božími, těm (totiž), kteří věří ve jméno jeho,",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 13,
        "text": "kteří se zrodili nikoli z krve, ani z vůle těla, ani z vůle muže, nýbrž z Boha.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 14,
        "text": "A Slovo tělem učiněno jest a přebývalo mezi námi a viděli jsme slávu jeho, slávu jako jednorozeného od Otce, plného milosti a pravdy. —",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 15,
        "text": "Jan vydal svědectví o něm a volal řka: „To byl ten, o němž jsem pravil: Ten jenž přijde po mně, přede mnou jest, neboť byl prve než já.“ —",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 16,
        "text": "Z plnosti jeho my všichni jsme obdrželi, a to milost jednu za druhou;",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 17,
        "text": "neboť zákon byl dán skrze Mojžíše, milost (však) a pravda přišla skrze Ježíše Krista.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 18,
        "text": "Boha nikdo nikdy neviděl; jednorozený Syn, jenž jest v lůně Otcově, ten to zjevil.",
        "pericopeId": "jn-1-1-18"
      },
      {
        "verse": 19,
        "text": "Toto jest svědectví Janovo, když židé z Jerusalema poslali k němu kněze a levity, aby se ho otázali: „Ty kdo jsi?“",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 20,
        "text": "Vyznal a nezapřel; vyznal: „Já nejsem Mesiáš.“",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 21,
        "text": "I otázali se ho: „Co tedy? Eliáš jsi ty?“ A řekl: „Nejsem.“ „(Onen-li) prorok jsi ty?“ A odpověděl: „Ne.“",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 22,
        "text": "Tedy řekli jemu: „Kdo jsi? Ať odpověď dáme těm, kteří nás poslali. Co pravíš sám o sobě?“",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 23,
        "text": "Pravil: „Já jsem hlas volajícího na poušti: ‚Spravte cestu Páně‘, jak pověděl prorok Isaiáš.“ —",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 24,
        "text": "Ti, kteří byli posláni, byli z fariseů. —",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 25,
        "text": "I otázali se ho a řekli mu: „Proč tedy křtíš, nejsi-li ani Mesiáš, ani Eliáš, ani prorok?“",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 26,
        "text": "Jan odpověděl jim řka: „Já křtím vodou, ale uprostřed vás stojí, jehož vy neznáte,",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 27,
        "text": "(jest to ten), jenž po mně přijíti má [jenž přede mnou jest], jemuž já nejsem hoden rozvázati řeménky u obuvi jeho.“ —",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 28,
        "text": "Toto se stalo v Betanii za Jordánem, kde Jan křtil.",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 29,
        "text": "Druhého dne Jan uzřel Ježíše, an jde k němu; i řekl: „Ejhle, Beránek Boží, který snímá hříchy světa.",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 30,
        "text": "To je ten, o němž jsem pravil: ‚Po mně přijde muž, jenž přede mnou jest, neboť byl prve nežli já‘.",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 31,
        "text": "Já jsem ho neznal, ale proto jsem přišel já křtít vodou, aby uveden byl v známost u lidu israelského.“",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 32,
        "text": "I vydal Jan svědectví řka: „Viděl jsem Ducha jako holubici sestupovati s nebe, a zůstal na něm.",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 33,
        "text": "Já jsem ho neznal, ale ten, jenž mě poslal křtít vodou, ten mi řekl: ‚Nad kým uvidíš Ducha sestupovati a na něm zůstávati, ten je to, jenž křtí Duchem svatým‘.",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 34,
        "text": "A já jsem uviděl a vydal svědectví, že tento jest Syn Boží.“",
        "pericopeId": "jn-1-19-34"
      },
      {
        "verse": 35,
        "text": "Druhého dne Jan stál (tam) opět a dva učedníci jeho (s ním).",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 36,
        "text": "Spatřiv Ježíše, že jde kolem, řekl: „Ejhle, Beránek Boží.“",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 37,
        "text": "Když uslyšeli ti dva učedníci, co praví, šli za Ježíšem.",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 38,
        "text": "Ježíš obrátiv se a uzřev je za sebou jíti, řekl jim: „Co hledáte?“ Oni mu řekli: „Rabbí,“ — to jest v překladě: „Mistře“ — „kde bydlíš?“",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 39,
        "text": "Dí jim: „Pojďte a vizte.“ Šli tedy a uzřeli, kde bydlí; a zůstali u něho ten den. Bylo kolem deseti hodin.",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 40,
        "text": "Jedním z těch dvou, kteří to slyšeli od Jana a ho následovali, byl Ondřej, bratr Šimona Petra.",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 41,
        "text": "Ten vyhledal nejprve bratra svého Šimona a řekl mu: „Nalezli jsme Mesiáše“ — (to jest v překladě „Kristus“, Pomazaný). —",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 42,
        "text": "I přivedl ho k Ježíšovi. Ježíš pohleděv na něho, řekl: „Ty jsi Šimon, syn Janův; ty budeš slouti Kéfas“ — (to jest v překladě „Petr“, Skála).",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 43,
        "text": "Druhého dne chtěl odejíti do Galileje a nalezl Filipa. I řekl mu Ježíš: „Pojď za mnou.“",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 44,
        "text": "Filip byl z Betsaidy, města Ondřejova a Petrova.",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 45,
        "text": "Filip vyhledal Natanaele a řekl mu: „Nalezli jsme toho, o němž psal Mojžíš v zákoně a proroci; je to Ježíš, syn Josefa z Nazareta.“",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 46,
        "text": "řekl mu Natanael: „Z Nazareta může býti něco dobrého?“ Dí mu Filip: „Pojď a viz.“",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 47,
        "text": "Ježíš viděl Natanaele, že jde k němu; i řekl o něm: „Hle, pravý israelita, v němž není lsti.“",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 48,
        "text": "Dí mu Natanael: „Odkud mě znáš?“ Ježíš odpověděl: „Prve nežli tě Filip zavolal, když jsi byl pod fíkem, viděl jsem tebe.“",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 49,
        "text": "Odpověděl mu Natanael: „Mistře, ty jsi syn Boží, ty jsi král israelský.“",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 50,
        "text": "Ježíš mu odpověděl: „Protože jsem ti řekl: ‚Viděl jsem tě pod fíkem‘, věříš; větší věci uvidíš nad tyto.“",
        "pericopeId": "jn-1-35-51"
      },
      {
        "verse": 51,
        "text": "A řekl mu: „V pravdě, vpravdě pravím vám: Uvidíte nebe otevřené a anděly Boží vystupovati a sestupovati na Syna člověka.“",
        "pericopeId": "jn-1-35-51"
      }
    ]
  },
  {
    "id": "jn-2",
    "bookId": "jn",
    "bookName": "Jan",
    "chapter": 2,
    "title": "Kapitola 2",
    "subtitle": "První znamení v Káně galilejské a očištění jeruzalémského chrámu",
    "translationName": "Překlad J. L. Sýkory a J. Hejčla (1947)",
    "translationNote": "Klasický český katolický překlad podle latinské Vulgáty se zřetelem k řeckému textu (volné dílo). Komentáře jsou připraveny předem pro klidné offline čtení bez potřeby API.",
    "pericopes": [
      {
        "id": "jn-2-1-12",
        "rangeLabel": "Jan 2,1–12",
        "title": "Svatba v Káně galilejské",
        "summary": "Na prosbu své matky proměňuje Ježíš šest kamenných nádob vody v nejlepší víno. Svatba v Káně je počátkem Ježíšových „znamení“, kterými zjevuje svou slávu.",
        "context": "V Janově evangeliu se zázraky nazývají „znamení“ (sémeia), protože vždy ukazují za sebe k hlubšímu tajemství Kristovy osoby. Šest nádob očišťování je nahrazeno hojností nového mesiášského vína.",
        "catholicTradition": "Druhé tajemství růžence světla ukazuje Mariinu přímluvu i její poslední zaznamenaná slova v evangeliích: „Cokoliv vám řekne, učiňte!“",
        "lectioDivinaQuestion": "Kde v mém životě už „došlo víno“ radosti a sil — a zvu do té prázdnoty Ježíše?",
        "prayerImpulse": "Pane, naplň moji chudou vodu všedního dne novým vínem své milosti a radosti.",
        "crossReferences": [
          "Iz 25,6",
          "Am 9,13",
          "Jan 19,25–27"
        ]
      },
      {
        "id": "jn-2-13-25",
        "rangeLabel": "Jan 2,13–25",
        "title": "Očištění chrámu a nový chrám Kristova těla",
        "summary": "O velikonocích vyhání Ježíš z chrámu obchodníky i směnárníky. Na žádost o znamení odpovídá: „Zbořte tento chrám, a ve třech dnech jej zase vystavím“ — myslel chrám svého těla.",
        "context": "Jan umisťuje vyčištění chrámu hned na začátek veřejné činnosti jako teologický klíč k celému evangeliu: skutečným místem setkání s Bohem se stává osoba ukřižovaného a vzkříšeného Krista.",
        "catholicTradition": "Po zmrtvýchvstání učedníci chápou smysl těchto slov — církev i každý pokřtěný jsou živým chrámem Ducha svatého (1 Kor 3,16).",
        "lectioDivinaQuestion": "Jaké obchodování nebo vypočítavost s Bohem potřebuje Kristus vyhnat z mého srdce?",
        "prayerImpulse": "Pane Ježíši, očisť chrám mého srdce, abych Ti sloužil nezištnou láskou a pravdou.",
        "crossReferences": [
          "Ž 69,10",
          "Mt 21,12–13",
          "1 Kor 3,16–17"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "jn-2-diff-zeno",
        "pericopeId": "jn-2-1-12",
        "verseStart": 3,
        "verseEnd": 5,
        "rangeLabel": "Jan 2,3–5",
        "questionTitle": "Proč Ježíš oslovuje svou matku „Ženo, co mně a tobě?“ — zní to nezdvořile?",
        "shortHint": "Aramejské oslovení úcty a teologický odkaz na novou Evu i „hodinu“ vykoupení.",
        "paragraphs": [
          "V českém uchu zní oslovení „Ženo“ chladně, avšak v semitském prostředí (řecky gynai) šlo o důstojné a uctivé oslovení — Ježíš jej stejně užívá i při umírání na kříži, když svěřuje Marii milovanému učedníkovi (Jan 19,26).",
          "Zároveň tím odkazuje na „ženu“ z knihy Genesis (Gn 3,15) a ze Zjevení (Zj 12): Maria vystupuje nejen jako pozemská matka, ale jako obraz církve a nová Eva u počátku vykupitelského díla.",
          "Věta „co mně a tobě? Ještě nepřišla hodina má“ připomíná, že Ježíš jedná podle Otcova času („hodina“ u Jana vždy míří ke kříži a oslavení). Maria se přesto neurazí, nýbrž s naprostou důvěrou říká služebníkům: „Cokoliv vám řekne, učiňte.“"
        ],
        "keyTakeaway": "Navzdory zdánlivě přísné formulaci je dialog v Káně projevem hluboké úcty i moci Mariiny přímluvy."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "text": "Třetího dne byla svatba v Káně galilejské. Byla tam matka Ježíšova a",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 2,
        "text": "byl po zván na svatbu také Ježíš a učedníci jeho.",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 3,
        "text": "Když se nedostávalo vína, matka Ježíšova řekla mu: „Nemají vína.“",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 4,
        "text": "I řekl jí Ježíš: „Co mně a tobě, ženo? Ještě nepřišla hodina má.“",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 5,
        "text": "Dí matka jeho služebníkům: „Cokoli vám řekne, učiňte.“",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 6,
        "text": "Bylo pak tam postaveno podle obyčeje k židovskému očišťování šest kamenných štoudví, z nichž každá o dvou nebo třech měrách.",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 7,
        "text": "Dí jim Ježíš: „Naplňte štoudve vodou.“ I naplnili je až do vrchu.",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 8,
        "text": "Ježíš jim řekl: „Nyní nalijte a neste správci svatby.“ I donesli.",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 9,
        "text": "Když správce svatby okusil vody vínem učiněné a nevěděl, odkud jest, — služebníci však, kteří vážili vodu, to věděli, — správce svatby zavolal ženicha a řekl mu:",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 10,
        "text": "„Každý člověk dává nej prve dobré víno, a když se podnapili, tehdy (to, které jest) špatnější; ty však zachoval jsi dobré víno až dosavad.“",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 11,
        "text": "Tim učinil Ježíš počátek divů v Káně galilejské a zjevil slávu svou; i uvěřili v něho učedníci jeho.",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 12,
        "text": "Potom odebral se do Kafarnaa, on i matka jeho a bratří jeho a učedníci jeho, a pobyli tam nemnoho dní.",
        "pericopeId": "jn-2-1-12"
      },
      {
        "verse": 13,
        "text": "Byly blízko velikonoce židovské; i odešel Ježíš do Jerusalema",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 14,
        "text": "a nalezl v chrámě prodavače býků a ovcí i holubů a penězoměnce, ani seděli.",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 15,
        "text": "I udělal z provázků (jako) bič a vyhnal všecky z chrámu, ovce a býky, a penězoměncům rozsypal peníze a stoly zpřevracel;",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 16,
        "text": "a těm, kteří prodávali holuby, řekl: „O dneste to odtud, nečiňte domu Otce mého domem kupeckým.“",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 17,
        "text": "I rozpomenuli se učedníci jeho, že je psáno: „Horlivost pro tvůj dům stravuje mě.“",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 18,
        "text": "Židé proto ujali slovo a řekli mu: „Které znamení ukazuješ nám (pro to), že ty věci právem činíš?“",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 19,
        "text": "Ježíš jim odpověděl: „Zbořte chrám tento, a ve třech dnech jej vystavím.“",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 20,
        "text": "Tu řekli židé: „Čtyřicet a šest roků stavěn byl chrám tento, a ty jej vystavíš ve třech dnech?“",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 21,
        "text": "On však to pravil o chrámu těla svého.",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 22,
        "text": "Když tedy vstal z mrtvých, rozpomenuli se učedníci jeho, že to pověděl; i uvěřili Písmu a slovu, které Ježíš řekl.",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 23,
        "text": "Když pak byl v Jerusalemě o velikonocích o slavnosti, mnozí uvěřili ve jméno jeho, vidouce zázraky jeho, které činil.",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 24,
        "text": "Ježíš sám však se jim nesvěřoval, poněvadž je znal všecky",
        "pericopeId": "jn-2-13-25"
      },
      {
        "verse": 25,
        "text": "a poněvadž neměl zapotřebí, aby kdo vydal (mu) svědectví o člověku; sám věděl, co je v člověku.",
        "pericopeId": "jn-2-13-25"
      }
    ]
  },
  {
    "id": "jn-3",
    "bookId": "jn",
    "bookName": "Jan",
    "chapter": 3,
    "title": "Kapitola 3",
    "subtitle": "Noční rozhovor s Nikodémem o znovuzrození a poslední svědectví Jana Křtitele",
    "translationName": "Překlad J. L. Sýkory a J. Hejčla (1947)",
    "translationNote": "Klasický český katolický překlad podle latinské Vulgáty se zřetelem k řeckému textu (volné dílo). Komentáře jsou připraveny předem pro klidné offline čtení bez potřeby API.",
    "pericopes": [
      {
        "id": "jn-3-1-21",
        "rangeLabel": "Jan 3,1–21",
        "title": "Rozhovor s Nikodémem o novém narození",
        "summary": "Fariseus a člen velerady Nikodém přichází za Ježíšem v noci. Ježíš mu zjevuje nutnost narodit se znovu z vody a Ducha a vyznává nejznámější větu Písma: „Neboť tak Bůh miloval svět...“",
        "context": "V Janově symbolice přichází Nikodém „v noci“, tedy ze tmy nepochopení — později se však Krista odvážně zastane v radě (Jan 7,50) i při pohřbu (Jan 19,39).",
        "catholicTradition": "Znovuzrození „z vody a Ducha“ je přímým základem svátosti křtu. Kristus nepřišel svět odsoudit, ale zachránit.",
        "lectioDivinaQuestion": "Jakou oblast svého života se ještě bojím vynést ze „tmy“ do jasného světla Boží pravdy?",
        "prayerImpulse": "Bože Otče, děkuji Ti, že jsi tak miloval svět, že jsi dal svého Syna — veď mě vždy k Tvému světlu.",
        "crossReferences": [
          "Num 21,8–9",
          "Ez 36,25–27",
          "Tit 3,5"
        ]
      },
      {
        "id": "jn-3-22-36",
        "rangeLabel": "Jan 3,22–36",
        "title": "Poslední svědectví Jana Křtitele: „On musí růst, já však se menšit“",
        "summary": "Když se Janovi učedníci strachují, že všichni odcházejí za Ježíšem, Jan se raduje jako přítel ženicha a pronáší své životní krédo pokory: „On musí růsti, já pak se umenšovati.“",
        "context": "Přítel ženicha (šošbin) v židovské svatební tradici nezištně připravoval radost ženicha a nevěsty — přesně tak chápe Jan své poslání před Kristem.",
        "catholicTradition": "Janova pokora je trvalou normou veškeré pastorační a duchovní služby v církvi: úspěch evangelia je důležitější než vlastní prestiž.",
        "lectioDivinaQuestion": "Kde dnes potřebuji vědomě „zmenšit“ vlastní ego, aby mohl více růst Kristus?",
        "prayerImpulse": "Pane, dej, abys v mém životě a mých rozhodnutích stále více rostl Ty, a moje pýcha ustupovala.",
        "crossReferences": [
          "Jan 1,29–34",
          "Pís 5,1",
          "Jan 3,16"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "jn-3-diff-znovuzrozeni",
        "pericopeId": "jn-3-1-21",
        "verseStart": 3,
        "verseEnd": 8,
        "rangeLabel": "Jan 3,3–8",
        "questionTitle": "Co znamená „narodit se znovu z vody a z Ducha“ — je to jen citový zážitek?",
        "shortHint": "Řecké anóthen znamená současně „znovu“ i „shůry“; církev v tom vždy viděla svátost křtu.",
        "paragraphs": [
          "Řecké příslovce anóthen má záměrnou dvojznačnost: znamená jak „znovu“ (jak jej doslovně pochopil Nikodém), tak „shůry“, tedy od Boha. Křesťanský život není jen morálním vylepšením starého člověka, ale novým stvořením darovaným shůry.",
          "Spojení „z vody a z Ducha“ vyjadřuje v souladu s proroctvím Ezechiela (Ez 36,25–27) i s praxí prvotní církve jednotu vnějšího znamení křtu (voda) a vnitřní proměňující moci Ducha svatého.",
          "Obraz větru (řecky pneuma znamená „vítr“ i „Duch“) pak připomíná, že Boží působení nelze lidsky naprogramovat ani uzavřít do úzkých schémat — je svobodné a rozpoznává se po svém ovoci."
        ],
        "keyTakeaway": "Křest je skutečným zrozením shůry k novému životu Božího dítěte, který dále rozvíjí naše svobodná spolupráce s Duchem."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "text": "Byl pak jeden člověk z fariseů, jménem Nikodém, náčelník židovský.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 2,
        "text": "Ten přišel k Ježíšovi v noci a řekl mu: „Mistře, víme, že jsi od Boha vyšel jako učitel; neboť nikdo nemůže činiti těch zázraků, které ty činíš, není-li Bůh s ním.“",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 3,
        "text": "Ježíš odpověděl a řekl mu: „V pravdě, vpravdě pravím tobě: Nenarodí-li se kdo znova, nemůže viděti království Božího.“",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 4,
        "text": "Dí jemu Nikodém: „Kterak může člověk se naroditi jsa starý? Může po druhé vejíti v život matky své a se (opět) naroditi?“",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 5,
        "text": "Ježíš odpověděl: „Vpravdě, vpravdě pravím tobě: Nenarodí-li se kdo znova z vody a Ducha [svatého], nemůže ve jíti do království Božího.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 6,
        "text": "Co se narodilo z těla, tělo jest, a co se narodilo z Ducha, duch jest.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 7,
        "text": "Nediv se, že jsem ti řekl: Musíte se znova naroditi.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 8,
        "text": "Vítr vane, kde chce, a slyšíš jeho hlas, ale nevíš, odkud přichází a kam jde; tak je to při každém, kdo se narodil z Ducha.“",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 9,
        "text": "Nikodém mu odpověděl: „Kterak se to může státi?“",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 10,
        "text": "Ježíš mu řekl: „Ty jsi učitelem v lidu israelském, a toho nevíš?",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 11,
        "text": "Vpravdě, vpravdě pravím tobě: Co víme, to mluvíme, a co jsme viděli, to osvěděujeme, a — svědectví našeho nepřijímáte.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 12,
        "text": "Jestliže jsem vám pověděl věci pozemské, a nevěříte, kterak uvěříte, povím-li vám věci nebeské?",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 13,
        "text": "A nikdo nevstoupil na nebe, leč jen ten, jenž s nebe sestoupil, (totiž) Syn člověka, který jest v nebi.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 14,
        "text": "A jako Mojžíš povýšil hada na poušti, tak musí povýšen býti Syn člověka,",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 15,
        "text": "aby každý, kdo v něho věří [nezahynul, nýbrž] měl život věčný.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 16,
        "text": "Neboť tak Bůh miloval svět, že Syna svého jednorozeného dal, aby nikdo, jenž v něho věří, nezahynul, nýbrž měl život věčný.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 17,
        "text": "Vždyť Bůh neposlal Syna svého na svět, aby soudil svět, nýbrž aby spasen byl svět skrze něho.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 18,
        "text": "Kdo věří v něho, nebývá souzen; kdo však nevěří, již jest odsouzen, poněvadž nevěří ve jméno jednorozeného Syna Božího.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 19,
        "text": "To pak jest soud, že světlo přišlo na svět, a lidé milovali více tmu nežli světlo; neboť skutky jejich byly zlé.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 20,
        "text": "Každý zajisté, kdo činí zlé, nenávidí světla a nejde ke světlu, aby ne byly usvědčeny skutky jeho.",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 21,
        "text": "Kdo však činí pravdu, jde ke světlu, aby skutky jeho se zjevily, neboť v Bohu jsou vykonány.“",
        "pericopeId": "jn-3-1-21"
      },
      {
        "verse": 22,
        "text": "Potom přišel Ježíš a učedníci jeho do země Judské a tam s nimi pobýval a křtil.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 23,
        "text": "Křtil však také Jan v Enon u Salimu, ne boť bylo tam mnoho vody. Lidé přicházeli a dávali se křtíti.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 24,
        "text": "Jan totiž nebyl ještě vsazen do žaláře.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 25,
        "text": "Vznikla pak hádka učedníků Janových se židy o očišťování.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 26,
        "text": "I přišli k Janovi a řekli mu: „Mistře, ten, jenž byl u tebe za Jordánem, jemuž ty jsi vydal svědectví, hle, ten křtí, a všichni jdou k němu.“",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 27,
        "text": "Jan odpověděl: „Člověk nemůže si nic vzíti, není-li mu dáno s nebe.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 28,
        "text": "Vy sami jste mi svědky, že jsem řekl: ‚Já nejsem Mesiáš, nýbrž jsem poslán před ním‘.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 29,
        "text": "Kdo má nevěstu, jest že nich; ženichův přítel však, který stojí a ho slyší, raduje se velmi z hlasu ženichova; nuže, tato radost má se naplnila.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 30,
        "text": "On musí růsti, já pak se menšiti.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 31,
        "text": "Kdo shůry přichází, jest nade všecky; kdo ze země jest, jest zemský a mluví po zemsku. Kdo s nebe přichází, [jest nade všecky,",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 32,
        "text": "a] co viděl a slyšel, o tom svědčí, ale svědectví jeho nikdo nepřijímá.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 33,
        "text": "Kdo přijal svědectví jeho, ten zpečetil, že Bůh jest pravdomluvný;",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 34,
        "text": "neboť ten, jehož Bůh poslal, mluví slova Boží; vždyť Bůh dává (mu) Ducha bez míry.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 35,
        "text": "Otec miluje Syna a všecko dal mu do ruky.",
        "pericopeId": "jn-3-22-36"
      },
      {
        "verse": 36,
        "text": "Kdo věří v Syna, má život věcný; kdo však nevěří v Syna, ne uzří života, nýbrž hněv Boží zůstává na něm.“",
        "pericopeId": "jn-3-22-36"
      }
    ]
  },
  {
    "id": "jn-4",
    "bookId": "jn",
    "bookName": "Jan",
    "chapter": 4,
    "title": "Kapitola 4",
    "subtitle": "Samaritánka u Jákobovy studnice a uzdravení syna královského úředníka",
    "translationName": "Překlad J. L. Sýkory a J. Hejčla (1947)",
    "translationNote": "Klasický český katolický překlad podle latinské Vulgáty se zřetelem k řeckému textu (volné dílo). Komentáře jsou připraveny předem pro klidné offline čtení bez potřeby API.",
    "pericopes": [
      {
        "id": "jn-4-1-42",
        "rangeLabel": "Jan 4,1–42",
        "title": "Ježíš a samařská žena u studnice",
        "summary": "V poledním žáru prosí unavený Ježíš opovrhovanou Samaritánku o vodu. Postupně jí odhaluje „vodu živou“, zná její minulost bez odsouzení a zjevuje se jí jako Mesiáš.",
        "context": "Židé se Samaritány neobchodovali a muži na veřejnosti s ženou nehovořili. Příchod ženy v poledne (6. hodina) naznačuje, že se stranila ostatních žen z vesnice.",
        "catholicTradition": "Rozhovor u studnice je mistrovskou ukázkou evangelizace i modlitby: Kristus vstupuje do naší žízně a zve k uctívání Otce „v Duchu a v pravdě“. Čte se tradičně o 3. neděli postní při přípravě katechumenů.",
        "lectioDivinaQuestion": "Jakou „studni“ se dnes marně snažím uhasit svou nejhlubší žízeň po lásce a smyslu?",
        "prayerImpulse": "Pane, dej mi napít té živé vody, abych už nikdy nežíznil po klamných náhražkách štěstí.",
        "crossReferences": [
          "Jer 2,13",
          "Iz 12,3",
          "Zj 21,6"
        ]
      },
      {
        "id": "jn-4-43-54",
        "rangeLabel": "Jan 4,43–54",
        "title": "Uzdravení syna královského úředníka v Káně",
        "summary": "Královský úředník prosí za umírajícího syna v Kafarnau. Ježíš ho neposílá čekat na zázrak, ale říká: „Jdi, syn tvůj živ jest.“ Úředník uvěří jeho slovu a syn se téže hodiny uzdraví.",
        "context": "Jde o druhé janovské „znamení“ v Káně. Víra zraje ze stupně žádosti o důkazy až k prosté důvěře v samotné Kristovo slovo.",
        "catholicTradition": "Spolehnutí na Kristovo slovo předtím, než vidíme výsledek, je cestou zralé víry.",
        "lectioDivinaQuestion": "Dovedu jít v pokoji na cestu v důvěře v Boží slovo i dříve, než uvidím viditelné řešení?",
        "prayerImpulse": "Pane, posilni moji víru, abych nežádal stále nové důkazy, ale spolehl se na Tvoje slovo.",
        "crossReferences": [
          "Mt 8,5–13",
          "Lk 7,1–10",
          "Jan 2,11"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "jn-4-diff-duch-pravda",
        "pericopeId": "jn-4-1-42",
        "verseStart": 21,
        "verseEnd": 24,
        "rangeLabel": "Jan 4,21–24",
        "questionTitle": "Znamená uctívání „v Duchu a v pravdě“, že chrámy, liturgie a svátosti už nejsou potřebné?",
        "shortHint": "Nejde o zrušení viditelné bohoslužby, ale o zakotvení ve společenství Ducha svatého a Krista.",
        "paragraphs": [
          "Samaritánka se ptá na starý spor mezi horou Garizim a Jeruzalémem. Ježíš odpovídá, že nastává hodina, kdy místo přestává být rozhodujícím sporem — nikoli však proto, že by tělesná modlitba byla špatná.",
          "„V Duchu a v pravdě“ u Jana neznamená pouhou soukromou zbožnost bez obřadů: „Duch“ je Duch svatý darovaný církvi a „pravda“ je sám Ježíš Kristus („Já jsem cesta, pravda a život“, Jan 14,6). Sám Ježíš i první církev se nadále shromažďovali ke společné modlitbě a lámání chleba.",
          "Každá liturgie i kostel však mají smysl jen tehdy, když nás skutečně spojují s Kristem v Duchu svatém a proměňují naše srdce."
        ],
        "keyTakeaway": "Pravá bohoslužba se neomezuje na zdi chrámu, nýbrž se rodí ze spojení s Kristem a Duchem svatým v životě i liturgii."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "text": "Když tedy Ježíš seznal, že fariseové uslyšeli, kterak Ježíš nabývá více učedníků a více křtí než Jan, —",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 2,
        "text": "ačkoliv Ježíš sám ne křtil, nýbrž učedníci jeho, —",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 3,
        "text": "opustil Judsko a odešel opět do Galileje.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 4,
        "text": "Musil však jíti Samařskem.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 5,
        "text": "I přišel k městu samařskému jménem Sichar, poblíže pole, které Jakub dal svému synu Josefovi.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 6,
        "text": "Byla tam také studnice Jakubova. Proto Ježíš, jsa cestou unaven, posadil se tak u studnice. Bylo kolem šesti hodin.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 7,
        "text": "Tu přišla jedna žena ze Samařska vážit vody. Ježíš řekl: „Dej mi píti.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 8,
        "text": "Učedníci jeho odešli totiž do města, aby nakoupili pokrmů.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 9,
        "text": "I řekla mu ta žena Samaritánka: „Kterak ty, jsa žid, žádáš ode mne píti, ježto já jsem žena samaritánská?“ Židé totiž neobcují se Samaritány.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 10,
        "text": "Ježíš jí odpověděl: „Kdybys znala dar Boží a kdo je ten, jenž ti praví: ‚Dej mi píti‘, ty bys ho poprosila a dal by ti vody živé.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 11,
        "text": "Dí mu žena: „Pane, ani nemáš, cím bys navážil, a studna jest hluboká; odkud tedy máš vodu živou?",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 12,
        "text": "Zdali ty jsi větší, než otec náš Jakub, který nám dal tu studnici, a sám z ní pil i synové jeho a dobytek jeho?“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 13,
        "text": "Ježíš jí odpověděl: „Každý, kdo pije z vody této, žízniti bude opět; kdo však se napije z vody, kterou já mu dám, nebude žízniti na věky;",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 14,
        "text": "nýbrž voda, kterou já mu dám, stane se v něm pramenem vody tryskající do života věčného.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 15,
        "text": "Dí jemu žena: „Pane, dej mi té vody, abych (již) nežíznila ani nechodila sem vážit.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 16,
        "text": "Ježíš jí řekl: „Jdi, zavolej muže svého a přijď sem.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 17,
        "text": "Žena odpověděla: „Nemám muže.“ Dí jí Ježíš: „Dobře jsi řekla: ‚Nemám muže‘;",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 18,
        "text": "neboť pět mužů jsi měla a ten, kterého nyní máš, není tvým mužem. To jsi pověděla pravdivě“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 19,
        "text": "Dí mu žena: „Pane, vidím, že ty jsi prorok.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 20,
        "text": "Otcové naši klaněli se na této hoře, a vy pravíte, že v Jerusalemě jest místo, kde náleží se klaněti.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 21,
        "text": "Ježíš jí řekl: „Ženo, věř mi, že při chází hodina, kdy nebudete se klaněti Otci ani na této hoře ani v Jerusalemě.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 22,
        "text": "Vy se klaníte tomu, čeho neznáte; my se klaníme tomu, co známe, poněvadž spása jest ze židů.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 23,
        "text": "Avšak přichází hodina, a nyní jest (tu), kdy praví ctitelé budou se klaněti Otci v duchu a v pravdě; neboť i Otec hledá takových, kteří by se mu (tak) klaněli.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 24,
        "text": "Bůh je duch, a ti, kteří se mu klanějí, v duchu a v pravdě mají se mu klaněti.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 25,
        "text": "Dí mu žena: „Vím, že přijde Mesiáš, — který slove Kristus, — když tedy přijde on, oznámí nám všecko.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 26,
        "text": "Ježíš jí řekl: „Já to jsem, jenž mluvím s tebou.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 27,
        "text": "Vtom přišli učedníci jeho a divili se, že mluví se ženou; přece však nikdo neřekl: „Čeho si přeješ?“ aneb „Proč s ní mluvíš?“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 28,
        "text": "Tu nechala žena konev svou a odešla do města a řekla oněm lidem:",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 29,
        "text": "„Pojďte a vizte člověka, který mi pověděl všecko, co jsem učinila; není-li on Mesiáš?“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 30,
        "text": "Vyšli tedy z města a brali se k němu.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 31,
        "text": "Mezitím učedníci jeho prosili ho řkouce: „Mistře, pojez.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 32,
        "text": "Ale on jim řekl: „Já mám pokrm k jídlu, o němž vy nevíte.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 33,
        "text": "Pravili tedy učedníci vespolek. „Zdali kdo přinesl mu jísti?“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 34,
        "text": "Ježíš jim řekl: „Můj pokrm jest činiti vůli toho, jenž mě poslal, a dokonati dílo jeho.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 35,
        "text": "Nepravíte vy: ‚Ještě čtyři měsíce, a bude žeň?“ Hle, pravím vám: Pozdvihněte očí svých a podívejte se na krajiny, že jsou již bílé ke žni.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 36,
        "text": "Žnec bere již odplatu a shromažďuje užitek k životu věčnému, aby se radoval, i rozsevač i žnec.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 37,
        "text": "V této věci pravdivé jest zajisté přísloví: ‚Jiný jest, kdo rozsévá, a jiný, kdo žne‘.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 38,
        "text": "Já jsem vás poslal žnouti, o čem jste ne pracovali; jiní pracovali, a vy jste vešli v práce jejich.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 39,
        "text": "Z onoho města mnoho Samaritánů uvěřilo v něho pro slova ženy, která vydávala svědectví: „Pověděl mi všecko, co jsem činila.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 40,
        "text": "Když tedy Samaritáni přišli k němu, prosili ho, aby pobyl u nich. I pobyl tam dva dni.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 41,
        "text": "A mnohem více jich uvěřilo v něho pro slovo jeho.",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 42,
        "text": "Pravili ženě: „Věříme již nikoli pro tvou řeč; neboť sami jsme slyšeli a víme, že tento je vpravdě Spasitel světa.“",
        "pericopeId": "jn-4-1-42"
      },
      {
        "verse": 43,
        "text": "Po dvou dnech vyšel tam odtud a odebral se do Galileje.",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 44,
        "text": "Neboť Ježíš sám vydal svědectví, že prorok není ve vážnosti ve své otčině.",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 45,
        "text": "Když tedy přišel do Galileje, Galilejští přijali ho (radostně), neboť viděli všecko, co činil v Jerusalemě o slavnosti; byli totiž také oni tam přišli na slavnost.",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 46,
        "text": "Přišel tedy zase do Kány galilejské, kde byl proměnil vodu ve víno. A byl jeden úředník královský v Kafarnau, jehož syn byl nemocen.",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 47,
        "text": "Ten uslyšev, že Ježíš přichází z Judska do Galileje, odebral se k němu a prosil ho, aby přišel a uzdravil mu syna; neboť počínal umírati.",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 48,
        "text": "I řekl mu Ježíš: „Neuzříte-li zázraků a divů, ne u v věříte“",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 49,
        "text": "Dí mu úředník královský: „Pane, pojď, prve než umře syn můj.“",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 50,
        "text": "Dí mu Ježíš: „Jdi, syn tvůj jest živ.“ Člověk ten uvěřil slovu, které mu pravil Ježíš, a šel.",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 51,
        "text": "Když pak byl již na cestě, služebníci jeho potkali se s ním a zvěstovali (mu), že syn jeho jest živ.",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 52,
        "text": "I otázal se jich na hodinu, ve kterou se mu ulevilo. Oni mu řekli: „Včera v hodinu sedmou přestala ho zimnice.“",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 53,
        "text": "Poznal tedy otec, že to byla ona hodina, ve které mu Ježíš řekl: „Syn tvůj jest živ.“ I uvěřil v něho on sám i celý dům jeho.",
        "pericopeId": "jn-4-43-54"
      },
      {
        "verse": 54,
        "text": "To byl druhý zázrak, který Ježíš učinil opět (v Káně), když přišel z Judska do Galileje.",
        "pericopeId": "jn-4-43-54"
      }
    ]
  },
  {
    "id": "jn-5",
    "bookId": "jn",
    "bookName": "Jan",
    "chapter": 5,
    "title": "Kapitola 5",
    "subtitle": "Uzdravení chromého u rybníka Bethesda a Ježíšovo svědectví o jednotě s Otcem",
    "translationName": "Překlad J. L. Sýkory a J. Hejčla (1947)",
    "translationNote": "Klasický český katolický překlad podle latinské Vulgáty se zřetelem k řeckému textu (volné dílo). Komentáře jsou připraveny předem pro klidné offline čtení bez potřeby API.",
    "pericopes": [
      {
        "id": "jn-5-1-18",
        "rangeLabel": "Jan 5,1–18",
        "title": "Uzdravení osmatřicet let nemocného u Bethesdy",
        "summary": "Při rybníku Bethesda se Ježíš ptá dlouhodobě nemocného: „Chceš být zdráv?“ a v sobotu ho uzdravuje. Když mu židé vyčítají porušení soboty, říká: „Otec můj dosud pracuje, i já pracuji.“",
        "context": "Věta „Otec můj dosud pracuje“ vyjadřuje, že Boží udržující a zachraňující láska nikdy neodpočívá — ani v sobotu. Posluchači to přesně chápou jako nárok na rovnost s Bohem.",
        "catholicTradition": "Otázka „Chceš být zdráv?“ zůstává klíčová i pro naše duchovní uzdravení: Bůh nikdy nevstupuje bez našeho svobodného přání změny.",
        "lectioDivinaQuestion": "Chci skutečně být uzdraven ze svých zlozvyků a starých zranění, nebo jsem si na ně už příliš zvykl?",
        "prayerImpulse": "Pane, polož do mého srdce upřímnou touhu po uzdravení a sílu vstát a chodit podle Tvého slova.",
        "crossReferences": [
          "Jan 7,22–23",
          "Lk 13,10–17",
          "Ex 20,8–11"
        ]
      },
      {
        "id": "jn-5-19-47",
        "rangeLabel": "Jan 5,19–47",
        "title": "Syn činí totéž co Otec a svědkové o Kristu",
        "summary": "Ježíš zjevuje svou dokonalou jednotu s Otcem v dávání života i v soudu. Jako své svědky uvádí Jana Křtitele, skutky, které mu svěřil Otec, i samotné Písmo a Mojžíše.",
        "context": "Výraz „Vpravdě, vpravdě“ (amen, amen) zdůrazňuje slavnostní božskou autoritu Kristových slov.",
        "catholicTradition": "Církev učí, že celý Starý zákon ukazuje na Krista: kdo čte Písmo s pokorou a touhou po Boží cti, rozpozná v něm Ježíše.",
        "lectioDivinaQuestion": "Hledám ve svém životě chválu od lidí kolem sebe, nebo tu jedinou čest, která přichází od Boha?",
        "prayerImpulse": "Otče, nauč mě ctít Tvého Syna jako pramen života a hledat jedině slávu, která je od Tebe.",
        "crossReferences": [
          "Dt 18,15–18",
          "Jan 10,30",
          "Jan 12,43"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "jn-5-diff-bethesda",
        "pericopeId": "jn-5-1-18",
        "verseStart": 1,
        "verseEnd": 9,
        "rangeLabel": "Jan 5,1–9",
        "questionTitle": "Co znamená zmínka o „andělovi, který sestupoval a hýbal vodou“ u rybníka Bethesda?",
        "shortHint": "Lidová představa doby zachycená ve Vulgátě; některé řecké rukopisy verš 4 vynechávají.",
        "paragraphs": [
          "Rybník Bethesda měl pět podloubí (což potvrdily i archeologické vykopávky v Jeruzalémě) a pravděpodobně byl napájen občasným podzemním pramenem, který občas zčeřil hladinu.",
          "Zmínka o andělovi čeřícím vodu (v. 3b–4) chybí v nejstarších řeckých rukopisech, je však přítomna v tradičním znění latinské Vulgáty i Sýkorova překladu jako doklad dobové lidové víry nemocných.",
          "Hlavní poselství však nezávisí na původu bublání vody: nemocný zbytečně čekal osmatřicet let na náhodný zázrak, dokud ho neoslovil sám Kristus — živý pramen uzdravení."
        ],
        "keyTakeaway": "Skutečné uzdravení nepřináší pověra ani štěstí, ale osobní setkání se slovem Ježíše Krista."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "text": "Potom byla slavnost židovská a Ježíš odebral se do Jerusalema.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 2,
        "text": "V Jerusalemě je při bravní (bráně) rybník, jenž hebrejsky slove Bethesda a má pět podloubí.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 3,
        "text": "V těch leželo veliké množství neduživců: slepých, chromých, ochrnulých, kteří čekali na pohyb vody.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 4,
        "text": "Anděl Páně totiž sestupoval časem do rybníka a hýbal vodou. A kdo po hnutí vody první vstoupil do rybníka, býval uzdraven, ať byl stižen neduhem kterým koliv.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 5,
        "text": "I byl tam jeden člověk, který byl nemocen již třicet osm roků.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 6,
        "text": "Toho Ježíš uzřev ležeti a seznav, že to s ním trvá již dlouhý čas, řekl mu: „Chceš býti zdráv?“",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 7,
        "text": "Nemocný odpověděl mu: „Pane, nemámčlověka, aby, když se voda pohne, spustil mě do rybníka; když pak já jdu, jiný sestoupí přede mnou.“",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 8,
        "text": "Dí mu Ježíš: „V staň, vezmi lože své a choď.“",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 9,
        "text": "Ihned uzdravil se člověk ten; i vzal lože své a chodil. Byla však toho dne sobota.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 10,
        "text": "Proto židé řekli tomu, jenž se uzdravil: „Jest sobota; není dovoleno tobě nosit lože tvé.“",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 11,
        "text": "On jim odpověděl: „Ten, jenž mne uzdravil, řekl mi: Vezmi lože své a choď.“",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 12,
        "text": "Tedy otázali se ho: „Kdo je ten člověk, který ti řekl: Vezmi lože své a choď?“",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 13,
        "text": "Ten však, jenž byl uzdraven, nevěděl, kdo jest, neboť Ježíš se vzdálil, poněvadž byl zástup na tom místě.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 14,
        "text": "Potom nalezl ho Ježíš ve chrámě a řekl mu: „Hle, jsi uzdraven, již více nehřeš, aby se ti ne přihodilo něco horšího.“",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 15,
        "text": "Člověk ten odešel a oznámil židům, že je to Ježíš, který ho uzdravil.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 16,
        "text": "Proto židé pronásledovali Ježíše, že to učinil v sobotu.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 17,
        "text": "Ježíš pak promluvil k nim: „Otec můj dosud pracuje, i já pracuji.“",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 18,
        "text": "Tedy židé hleděli proto tím více ho usmrtiti, ježto nejen rušil sobotu, nýbrž i Boha nazýval Otcem svým, čině se rovným Bohu.",
        "pericopeId": "jn-5-1-18"
      },
      {
        "verse": 19,
        "text": "Ježíš tedy odpověděl jim: „V pravdě, vpravdě pravím vám: Nemůže Syn sám od sebe činiti nic, leč co vidí, že činí Otec. Cokoli totiž činí on, to činí podobně i Syn;",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 20,
        "text": "neboť Otec miluje Syna a ukazuje mu všecko, co sám činí; a větší ještě skutky nad to ukáže mu, abyste se divili.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 21,
        "text": "Jako totiž Otec mrtvé křísí a oživuje, tak i Syn, koho chce, oživuje.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 22,
        "text": "Neboť Otec nesoudí nikoho, ale veškeren soud dal Synu,",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 23,
        "text": "aby všichni ctili Syna, jako ctí Otce. Kdo nectí Syna, nectí Otce, který ho poslal.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 24,
        "text": "Vpravdě, vpradě pravím vám: Kdo slyší slovo mé a věří tomu, jenž mě poslal, má život věčný a soudu nepropadá, nýbrž přešel ze smrti do života.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 25,
        "text": "Vpravdě, vpravdě pravím vám: Přichází hodina a nyní jest, kdy mrtví uslyší hlas Syna Božího, a ti, kteří uslyší, živi budou;",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 26,
        "text": "neboť jako Otec má život sám v sobě, tak dal i Synu, aby měl život sám v sobě,",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 27,
        "text": "a dal mu moc konati soud, poněvadž jest Syn člověka.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 28,
        "text": "Nedivte se tomu, neboť přichází hodina, ve které všichni, kteří v hrobech jsou, uslyší hlas jeho,",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 29,
        "text": "a půjdou ti, kteří dobřečinili, na vzkříšení k životu, ti však, kteří zlé páchali, na vzkříšení k soudu.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 30,
        "text": "Nemohu já sám od sebe činiti nic. Jak slyším, (tak) soudím a soud můj jest spravedlivý, neboť nehledám vůle své, nýbrž vůli toho, jenž mě poslal.“",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 31,
        "text": "„Vydávám-li já svědectví sám o sobě, svědectví mé není spolehlivé.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 32,
        "text": "Jiný jest, kdo svěděí o mně, a já vím, že spolehlivé je svědectví, které vydává o mně.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 33,
        "text": "Vy jste poslali k Janovi, a on vydal svědectví pravdě;",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 34,
        "text": "já však nepřijímám svědectví od člověka, ale toto pravím, abyste vy byli spaseni.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 35,
        "text": "On byl svíce hořící a svítící, ale vám se zachtělo (jen) na chvíli se veseliti ve světle jeho.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 36,
        "text": "Já však mám svědectví větší nežli (jest) Janovo; ty skutky totiž, které mi dal Otec, abych je vykonal, ty skutky, které činím, vydávají o mně svědectví, že Otec mě poslal.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 37,
        "text": "I sám Otec, který mě poslal, vydal svědectví o mně. Vy jste ovšem nikdy ani hlasu jeho neslyšeli ani tváře jeho neviděli",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 38,
        "text": "a slova jeho trvale nechováte v sobě, neboť vy ne věříte tomu, kteréhož on poslal.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 39,
        "text": "Zpytujete Písma, neboť se domníváte, že v nich máte život věčný. Také ona jsou to, jež vydávají svědectví o mně,",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 40,
        "text": "a vy (přece) nechcete při jíti ke mně, abyste měli život.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 41,
        "text": "Oslavy od lidí nepřijímám,",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 42,
        "text": "ale poznal jsem vás, že (totiž) lásky k Bohu nemáte v sobě.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 43,
        "text": "Já jsem přišel ve jménu Otce svého, a nepřijímáte mne; jiný-li přijde ve jm énu svém, toho přijmete.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 44,
        "text": "Kterak můžete uvěřiti vy, kteří přijímáte čest jedni od druhých, a té cti, která jest od jediného Boha, nehledáte?",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 45,
        "text": "Nedomnívejte se, že já budu žalovati na vás u Otce; jestiť, kdo na vás žaluje, totiž Mojžíš, v nějž vy doufáte.",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 46,
        "text": "Neboť kdybyste věřili Mojžíšovi, věřili byste i mně; o mně psal on;",
        "pericopeId": "jn-5-19-47"
      },
      {
        "verse": 47,
        "text": "pakli však ne věříte jeho písmu, kterak uvěříte mým slovům?“",
        "pericopeId": "jn-5-19-47"
      }
    ]
  },
  {
    "id": "jn-6",
    "bookId": "jn",
    "bookName": "Jan",
    "chapter": 6,
    "title": "Kapitola 6",
    "subtitle": "Nasycení pěti tisíců, chůze po moři a řeč o chlebu života (Eucharistii)",
    "translationName": "Překlad J. L. Sýkory a J. Hejčla (1947)",
    "translationNote": "Klasický český katolický překlad podle latinské Vulgáty se zřetelem k řeckému textu (volné dílo). Komentáře jsou připraveny předem pro klidné offline čtení bez potřeby API.",
    "pericopes": [
      {
        "id": "jn-6-1-15",
        "rangeLabel": "Jan 6,1–15",
        "title": "Nasycení pěti tisíců u Tiberiadského moře",
        "summary": "Před velikonocemi nasytí Ježíš pět tisíc mužů pěti ječnými chleby a dvěma rybami, sebere dvanáct košů zbytků a vzdálí se do hor, když ho zástup chce násilně provolat králem.",
        "context": "Pět ječných chlebů připomíná proroka Elíšu (2 Král 4,42–44). Ježíš odmítá politické mesiášství založené jen na chlebu a moci.",
        "catholicTradition": "Zázrak připravuje srdce posluchačů na velkou eucharistickou řeč v kafarnaumské synagoze.",
        "lectioDivinaQuestion": "Nežádám od Boha někdy pouze naplnění vlastních potřeb místo hlubšího vztahu s ním samým?",
        "prayerImpulse": "Pane, děkuji Ti za chléb pro každý den a nauč mě hledat i pokrm, který nepomíjí.",
        "crossReferences": [
          "2 Král 4,42–44",
          "Lk 9,10–17",
          "Jan 6,27"
        ]
      },
      {
        "id": "jn-6-16-21",
        "rangeLabel": "Jan 6,16–21",
        "title": "Ježíš kráčí po rozbouřeném moři",
        "summary": "V temnotě a bouři vidí učedníci Ježíše kráčet po vodě; on je utiší slovy „Já jsem to, nebojte se“ a loď ihned přistane u břehu.",
        "context": "Slova „Já jsem to“ (egó eimi) v Janově evangeliu souzní se starozákonním Božím jménem z knihy Exodus.",
        "catholicTradition": "Uprostřed noci a nejistoty zjevuje Kristus svou božskou moc nad živly a přináší bezpečí.",
        "lectioDivinaQuestion": "Kdy jsem uprostřed své životní bouře jasně zaslechl Kristovo ujištění: „Já jsem to, neboj se“?",
        "prayerImpulse": "Pane, vstoupíš-li do loďky mého života, přichází s Tebou klid a jistý cíl.",
        "crossReferences": [
          "Ex 3,14",
          "Mt 14,22–33",
          "Mk 6,45–52"
        ]
      },
      {
        "id": "jn-6-22-59",
        "rangeLabel": "Jan 6,22–59",
        "title": "Řeč o chlebu života v kafarnaumské synagoze",
        "summary": "Ježíš se představuje jako pravý chléb s nebe větší než Mojžíšova mana: „Já jsem chléb živý... Chléb, který já dám, jest tělo mé za život světa.“",
        "context": "V Sýkorově–Hejčlově překladu podle Vulgáty má kapitola 6 celkem 72 veršů (verš 66 a 67 člení řeč o něco podrobněji než moderní ekumenické vydání).",
        "catholicTradition": "Tato kapitola je nejhlubším biblickým svědectvím o skutečné přítomnosti Krista v eucharistii (KKC 1338, 1384).",
        "lectioDivinaQuestion": "Přicházím k eucharistii s hladem duše po živém Kristu, nebo pouze ze setrvačnosti?",
        "prayerImpulse": "Chlebe života, živý Pane Ježíši, nasyť moji duši a proměň můj život ve službu lásky.",
        "crossReferences": [
          "Ex 16,4–15",
          "Lk 22,19–20",
          "1 Kor 11,23–26"
        ]
      },
      {
        "id": "jn-6-60-72",
        "rangeLabel": "Jan 6,60–72",
        "title": "Krize víry a Petrovo vyznání: „Pane, ke komu půjdeme?“",
        "summary": "Mnozí učedníci pro „tvrdou řeč“ odcházejí. Na Ježíšovu otázku Dvanácti odpovídá Šimon Petr za všechny: „Pane, ke komu půjdeme? Slova věčného života máš!“",
        "context": "Ježíš neslevuje ze své řeči, ani když ho posluchači opouštějí — svoboda věřícího patří k jádru vztahu s ním. Závěrečný verš 72 (podle číslování Vulgáty a překladu z r. 1947) připomíná Jidáše.",
        "catholicTradition": "Petrovo vyznání je vzorem věrnosti církve ve chvílích, kdy tajemství víry přesahuje lidský rozum.",
        "lectioDivinaQuestion": "Ke komu se obracím, když i pro mě jsou některá slova evangelia „tvrdá“ a náročná?",
        "prayerImpulse": "Pane, ke komu bychom šli? Ty máš slova věčného života — upevni moji věrnost Tobě.",
        "crossReferences": [
          "Mt 16,16",
          "Jan 13,2",
          "Sk 4,12"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "jn-6-diff-telo",
        "pericopeId": "jn-6-22-59",
        "verseStart": 51,
        "verseEnd": 59,
        "rangeLabel": "Jan 6,51–59",
        "questionTitle": "Myslí Ježíš „jísti tělo a píti krev“ jen symbolicky, nebo skutečně?",
        "shortHint": "Opakování, zesílené řecké sloveso trógó i fakt, že Ježíš neodvolal své slovo ani při odchodu učedníků.",
        "paragraphs": [
          "V hebrejském prostředí mělo „jísti něčí tělo“ význam nepřátelství a pití krve bylo zákonem přísně zakázáno (Lv 17,10–14). Posluchači se proto pohoršili: „Jak nám tento může dáti své tělo k jídlu?“",
          "Kdyby šlo o pouhou metaforu pro přijetí jeho učení, Ježíš by neporozumění hned opravil (tak jako to udělal jinde). Místo toho své tvrzení ještě zesiluje řeckým slovesem trógó — doslova „žvýkat, pojídat“ — a říká „neboť tělo mé je vpravdě pokrm a krev má vpravdě nápoj“.",
          "Katolická tradice vždy chápala tato slova v plné svátostné skutečnosti eucharistie: nejde o hrubé tělesné pojetí (kanibalismus), nýbrž o reálnou svátostnou přítomnost vzkříšeného a oslaveného Krista pod způsobami chleba a vína."
        ],
        "keyTakeaway": "Eucharistie není pouhým symbolem vzpomínky, nýbrž skutečným darem oslaveného Krista, který nás sjednocuje se svým životem."
      },
      {
        "id": "jn-6-diff-72",
        "pericopeId": "jn-6-60-72",
        "verseStart": 64,
        "verseEnd": 72,
        "rangeLabel": "Jan 6,64–72",
        "questionTitle": "Proč má 6. kapitola v tomto překladu 72 veršů místo běžných 71?",
        "shortHint": "Tradiční členění latinské Vulgáty Clementiny převzaté Sýkorou a Hejčlem (1947).",
        "paragraphs": [
          "Moderní kritická vydání řeckého textu dělí závěr 6. kapitoly do 71 veršů. Latinská Vulgáta Clementina — a podle ní i klasický český překlad J. L. Sýkory a J. Hejčla (1947) — však člení verše o poznání jemněji kolem výroků o nevěřících a Jidášovi, takže kapitola dosahuje verše 72.",
          "Textový obsah zůstává zcela totožný: žádný výrok nechybí ani nepřibývá; rozdíl spočívá pouze v číslování veršů."
        ],
        "keyTakeaway": "Věrnost 72 veršům zachovává autentickou podobu českého překladu Sýkory a Hejčla z roku 1947."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "text": "Potom odešel Ježíš za moře Galilejské, to jest Tiberiadské,",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 2,
        "text": "a veliký zástup šel za ním, neboť viděli zázraky, které činil na nemocných.",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 3,
        "text": "I vystoupil Ježíš na horu a posadil se tam se svými učedníky.",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 4,
        "text": "Byly blízko velikonoce, slavnost židovská.",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 5,
        "text": "Tedy Ježíš když pozdvihl oči a spatřil, že zástup veliký jde k němu, pravil Filipovi: „Odkud nakoupíme chlebů, aby pojedli tito?“",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 6,
        "text": "To řekl zkoušeje ho, neboť sám věděl, co hodlá učiniti.",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 7,
        "text": "Filip mu odpověděl: „Za dvě stě denárů chlebů ne stačí jim, aby každý něco málo dostal.“",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 8,
        "text": "Dí jemu jeden z učedníků jeho, (totiž) Ondřej, bratr Šimona Petra:",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 9,
        "text": "„Je zde jeden chlapec, který má pět chlebů ječných a dvě ryby, ale co je to na tak mnohé?“",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 10,
        "text": "Tedy řekl Ježíš: „Rozkažte lidem, ať se posadí.“ Bylo mnoho trávy na tom místě. I posadilo se mužů po čtem asi pět tisíc.",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 11,
        "text": "Tu Ježíš vzal chleby a díky učiniv rozdal je sedícím; podobně i z ryb, kolik chtěli.",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 12,
        "text": "Když se nasytili, řekl svým učedníkům: „Seberte zbylé kousky, ať nezhynou.“",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 13,
        "text": "I sebrali je a naplnili dvanáct košů kousky z pěti chlebů ječných, které zbyly po těch, kteří jedli.",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 14,
        "text": "Tedy ti lidé, uzřevše zázrak, jejž učinil Ježíš, pravili: „To jest jistě ten prorok, který má přijíti na svět.“",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 15,
        "text": "Proto Ježíš poznav, že chtějí přijíti a chopiti ho, aby ho učinili králem, uchýlil se opět na horu sám jediný.",
        "pericopeId": "jn-6-1-15"
      },
      {
        "verse": 16,
        "text": "Když pak byl večer, učedníci jeho sestoupili k moři,",
        "pericopeId": "jn-6-16-21"
      },
      {
        "verse": 17,
        "text": "a vstoupivše na loď, plavili se přes moře do Kafarnaa. Již se tmělo a Ježíš ještě k nim nepřišel.",
        "pericopeId": "jn-6-16-21"
      },
      {
        "verse": 18,
        "text": "Moře však se zdvíhalo, ježto vál veliký vítr.",
        "pericopeId": "jn-6-16-21"
      },
      {
        "verse": 19,
        "text": "Když tedy urazili asi dvacet pět nebo třicet honů, spatřili Ježíše, že kráčí po moři a přibližuje se k lodi; i báli se.",
        "pericopeId": "jn-6-16-21"
      },
      {
        "verse": 20,
        "text": "On však jim řekl: „Já jsem to; nebojte se.“",
        "pericopeId": "jn-6-16-21"
      },
      {
        "verse": 21,
        "text": "Tu chtěli ho vzíti na loď, ale loď byla hned u země, kam se ubírali.",
        "pericopeId": "jn-6-16-21"
      },
      {
        "verse": 22,
        "text": "Druhého dne lid, který stál za mořem, zvěděl, že nebylo tam jiné lodi, leč jen jedna, a že Ježíš nevstoupil s učedníky svými na tu loď, ale že učedníci jeho sami odpluli;",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 23,
        "text": "jiné však lodi připluly z Tiberiady blízko k tomu místu, kde byli jedli chléb, když Pán díky učinil.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 24,
        "text": "Když tedy lid viděl, že tam Ježíše není, ani učedníků jeho, vstoupili na lodi a dostali se do Kafarnaa, hledajíce Ježíše.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 25,
        "text": "A nalezše ho za mořem, řekli jemu: „Mistře, kdy jsi sem přišel?“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 26,
        "text": "Ježíš jim odpověděl: „V pravdě, vpravdě pravím vám: Hledáte mne ne proto, že jste viděli divy, ale že jste jedli z chlebů a nasytili se.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 27,
        "text": "Pracujte nikoliv o pokrm pomíjející, nýbrž o pokrm, který zůstává k životu věčnému, který vám dá Syn člověka; neboť toho potvrdil Otec, Bůh.“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 28,
        "text": "I řekli mu: „Co máme činiti, abychom konali díla Boží?“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 29,
        "text": "Ježíš jim odpověděl: „To jest dílo Boží, abyste věřili v toho, jehož on poslal.“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 30,
        "text": "Tu mu řekli: „Které znamení tedy činíš ty, abychom je viděli a tobě věřili? Co konáš?",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 31,
        "text": "Otcové naši jedli manu na poušti, jakož jest psáno: ‚Chléb s nebe dal jim k jídlu‘.“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 32,
        "text": "Tedy řekl jim Ježíš: „Vpravdě, vpravdě pravím vám: Nikoliv Mojžíš dal vám chléb s nebe, nýbrž Otec můj dává vám pravý chléb s nebe.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 33,
        "text": "Neboť chléb Boží jest ten, který sestupuje s nebe a dává život světu.“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 34,
        "text": "I řekli mu židé: „Pane, povždy nám dávej ten chléb.“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 35,
        "text": "A Ježíš jim řekl: „Já jsem chléb života; kdo přichází ke mně, nebude lačněti, a kdo věří ve mne, nebude žízniti nikdy.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 36,
        "text": "Avšak řekl jsem vám, že jste mě i viděli, ale nevěříte.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 37,
        "text": "Všecko, co mi dává Otec, přijde ke mně a toho, kdo ke mně přijde, nevyvrhnu ven,",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 38,
        "text": "neboť jsem sestoupil s nebe, nikoliv abych činil vůli svou, nýbrž vůli toho, jenž mě poslal.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 39,
        "text": "Toto pak jest vůle toho, jenž mě poslal, (Otce), abych neztratil nic z toho, co mi dal, nýbrž abych to vzkřísil v den poslední.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 40,
        "text": "Neboť to jest vůle Otce mého, (který mě poslal), aby každý, kdo vidí Syna a věří v něho, měl život věčný; a já ho vzkřísím v den poslední.“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 41,
        "text": "I reptali židé na něho, že řekl: „Já jsem chléb, který s nebe sestoupil,“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 42,
        "text": "a pravili: „Není-li to Ježíš, syn Josefův, jehož otce i matku známe? Kterak tedy praví: ‚S nebe jsem sestoupil‘.“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 43,
        "text": "Ježíš tedy jim odpověděl: „Nereptejte vespolek.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 44,
        "text": "Nikdo nemůže přijíti ke mně, nepřitáhne-li ho Otec, který mě poslal; a já ho vzkřísím v den poslední.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 45,
        "text": "Je psáno v prorocích: ‚A budou všichni poučováni od Boha‘. Každý, kdo uslyšel od Otce a se naučil, přichází ke mně.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 46,
        "text": "Nepravím tím, že by kdo viděl Otce, leč jen ten, jenž jest od Boha, ten viděl Otce.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 47,
        "text": "Vpravdě, vpravdě pravím vám: Kdo věří ve mne, má život věčný.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 48,
        "text": "Já jsem chléb života.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 49,
        "text": "Otcové vaši jedli na poušti manu a zemřeli.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 50,
        "text": "To jest chléb s nebe sestupující, aby, jí-li kdo z něho, nezemřel.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 51,
        "text": "Já jsem chléb živý, jenž s nebe sestoupil.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 52,
        "text": "Bude-li kdo jísti z chleba toho, živ bude na věky. A chléb, který já dám, tělo mé jest, (které dám) za život světa.“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 53,
        "text": "Tu hádali se židé vespolek: „Kterak může tento dáti nám tělo své k jídlu?“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 54,
        "text": "Proto řekl jim Ježíš: „V pravdě, vpravdě pravím vám: Nebudete-li jísti těla Syna člověka a píti jeho krve, nebudete míti v sobě života.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 55,
        "text": "Kdo jí mé tělo a pije mou krev, má život věčný, a já ho vzkřísím v den poslední.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 56,
        "text": "Ne boť tělo mé vpravdě jest pokrm a krev má vpravdě jest nápoj.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 57,
        "text": "Kdo jí mé tělo a pije mou krev, zůstává ve mně a já v něm.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 58,
        "text": "Jako mne poslal živý Otec a já živ jsem skrze Otce, tak i ten, kdo jí mne, živ bude skrze mne.",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 59,
        "text": "Toto jest chléb, jenž s nebe sestoupil, ne jako otcové (vaši) jedli manu a zemřeli. Kdo jí chléb tento, živ bude na věky.“",
        "pericopeId": "jn-6-22-59"
      },
      {
        "verse": 60,
        "text": "To pověděl, když učil v synagoze v Kafarnau.",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 61,
        "text": "Tu mnozí z učedníků jeho uslyševše to řekli: „Tvrdá je ta řeč; kdo ji může poslouchat?“",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 62,
        "text": "Ale Ježíš věda sám u sebe, že učedníci jeho na to reptají, řekl jim: „To vás pohoršuje?",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 63,
        "text": "Co tedy, až uzříte Syna člověka, jak vstupuje tam, kde byl dříve?",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 64,
        "text": "Duch je to, jenž oživuje, tělo nic neprospívá; ta slova však, která jsem já mluvil vám, jsou duch a život.",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 65,
        "text": "Ale jsou někteří mezi vámi, kteří nevěří.“ Věděl zajisté Ježíš od počátku, kdo jsou nevěřící, a kdo je ten, jenž ho zradí.",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 66,
        "text": "pravil: „Proto jsem vám řekl, že nikdo nemůže přijíti ke mně, není-li mu dáno od Otce (mého).“",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 67,
        "text": "Od té doby mnozí z učedníků jeho odešli zpět a nechodili již s ním.",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 68,
        "text": "Řekl tedy ke dvanácti: „Chcete i vy ode jíti?“",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 69,
        "text": "Šimon Petr mu odpověděl: „Pane, ke komu půjdeme? Ty máš slova života věčného,",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 70,
        "text": "a my jsme uvěřili a poznali, že ty jsi Mesiáš, Syn Boží.“",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 71,
        "text": "Odpověděl jim Ježíš: „Zdali nevyvolil jsem vás dvanáct? A jeden z vás je ďábel.“",
        "pericopeId": "jn-6-60-72"
      },
      {
        "verse": 72,
        "text": "Pravil to o Jidášovi, synu Šimona Iškariotského; neboť to byl ten, jenž ho měl zraditi, ač byl jedním ze dvanácti.",
        "pericopeId": "jn-6-60-72"
      }
    ]
  }
];
