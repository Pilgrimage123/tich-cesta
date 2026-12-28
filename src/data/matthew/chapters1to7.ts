import type { BibleChapter } from '../../types/bible';

export const MATTHEW_BOOK_TITLE = 'Evangelium podle sv. Matouše';
export const MATTHEW_TRANSLATION_NAME = 'Překlad J. L. Sýkory a J. Hejčla (1947)';
export const MATTHEW_TRANSLATION_NOTE =
  'Klasický český katolický překlad podle latinské Vulgáty se zřetelem k řeckému textu (volné dílo). Komentáře jsou připraveny předem pro klidné offline čtení bez potřeby API.';



export const MATTHEW_CHAPTERS_1_TO_7: BibleChapter[] = [
  {
    "id": "mt-1",
    "bookId": "mt",
    "bookName": "Matouš",
    "chapter": 1,
    "title": "Kapitola 1",
    "subtitle": "Rodokmen Ježíše Krista a zvěstování svatému Josefovi",
    "translationName": MATTHEW_TRANSLATION_NAME,
    "translationNote": MATTHEW_TRANSLATION_NOTE,
    "pericopes": [
      {
        "id": "mt-1-1-17",
        "rangeLabel": "Mt 1,1–17",
        "title": "Rodokmen Ježíše Krista ve třech čtrnáctkách",
        "summary": "Matouš otevírá evangelium rodokmenem od Abrahama přes krále Davida až po Josefa a Marii, z níž se narodil Kristus.",
        "context": "Záměrně uspořádaný rodokmen do tří řad po čtrnácti generacích (číselná hodnota hebrejských souhlásek jména David je 4+6+4 = 14) ukazuje Ježíše jako dědice slibů Abrahamových i Davidových. Překvapivě jsou jmenovány čtyři ženy (Tamara, Rahab, Rút, žena Uriášova) – cizinky či ženy s nečekaným osudem, kterými Bůh vedl dějiny spásy.",
        "catholicTradition": "Církev čte tento slavnostní rodokmen 17. prosince i na vigiliích Narození Páně: připomíná, že Boží Syn nevstoupil do vymyšlené pohádky, ale do reálných, hříchem i milostí protkaných lidských generací.",
        "lectioDivinaQuestion": "Přijímám s vděčností i svůj vlastní rodinný příběh se všemi světly i stíny jako místo, kam smí vstoupit Kristus?",
        "prayerImpulse": "Pane dějin, děkuji za všechny předky a za to, že jsi vstoupil do našeho skutečného lidského rodu.",
        "crossReferences": [
          "Gn 12,3",
          "2 Sam 7,12–16",
          "Rút 4,18–22",
          "Lk 3,23–38"
        ]
      },
      {
        "id": "mt-1-18-25",
        "rangeLabel": "Mt 1,18–25",
        "title": "Sen svatého Josefa a jméno Emanuel",
        "summary": "Spravedlivý Josef váhá před tajemstvím Mariina mateřství, přijímá andělovo slovo a dává dítěti jméno Ježíš.",
        "context": "V židovském právu bylo zasnoubení již závazným prvním krokem manželství. Josef nechce Marii vystavit veřejné hanbě ani soudu, ale hledá tiché řešení. Anděl odhaluje, že dítě je z Ducha svatého, a svěřuje Josefovi otcovské poslání: pojmenovat chlapce „Ježíš“ („Hospodin zachraňuje“).",
        "catholicTradition": "Katolická církev uctívá svatého Josefa jako spravedlivého a tichého strážce tajemství Vtělení (KKC 497). Způsob formulace „aniž by ji poznal, až porodila“ v biblické řečtině i tradici vyjadřuje skutečnost až do chvíle porodu, aniž by popíral trvalé panenství Panny Marie.",
        "lectioDivinaQuestion": "Když nerozumím cestám lidí kolem sebe, jednám zbrkle, nebo hledám tichou a milosrdnou spravedlnost jako Josef?",
        "prayerImpulse": "Svatý Josefe, vypros nám tichou odvahu přijímat Boží plány i tehdy, když přesahují naše představy.",
        "crossReferences": [
          "Iz 7,14",
          "Lk 1,26–38",
          "Lk 2,1–7"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "mt-1-diff-emanuel",
        "pericopeId": "mt-1-18-25",
        "verseStart": 22,
        "verseEnd": 25,
        "rangeLabel": "Mt 1,22–25",
        "questionTitle": "Co znamená proroctví o panně a proč text říká „nepoznal ji, až porodila syna prvorozeného“?",
        "shortHint": "Naplnění Izaiáše 7,14 v Kristu a význam biblických výrazů „až“ a „prvorozený“.",
        "paragraphs": [
          "Matouš cituje proroka Izaiáše (Iz 7,14) podle řeckého překladu Septuaginty: „Hle, panna (řecky parthenos) počne a porodí syna.“ Zatímco původní hebrejské slovo almah znamenalo mladou dívku vdaného věku, starověký židovský překlad do řečtiny jej přeložil slovem panna. Pro Matouše je tato historická událost v Judsku předobrazem, který dochází plného a doslovného naplnění teprve v Mariině panenském početí z Ducha svatého.",
          "Druhá častá otázka se týká 25. verše: „ale nepoznal ji, až porodila syna svého prvorozeného“. V češtině slovo „až“ obvykle naznačuje, že po určité chvíli nastala změna. V biblickém hebrejském a řeckém vyjadřování však spojka „dokud / až“ pouze uzavírá pohled k určitému bodu, aniž by vypovídala o tom, co bylo potom (srov. Ž 110,1 „seď po mé pravici, dokud nepoložím...“ nebo 2 Sam 6,23).",
          "Rovněž titul „prvorozený“ byl v Izraeli právním pojmem pro první dítě otevírající lůno matky, které patřilo Bohu (Ex 13,2), bez ohledu na to, zda následovaly další děti. Proto církev od apoštolské doby vyznává trvalé panenství Matky Boží."
        ],
        "keyTakeaway": "Výrazy „až“ a „prvorozený“ v biblickém jazyce zdůrazňují jedinečnost Ježíšova početí a postavení, nikoli změnu po jeho narození."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "pericopeId": "mt-1-1-17",
        "text": "Rodokmen Ježíše Krista, syna Davidova, syna Abrahamova."
      },
      {
        "verse": 2,
        "pericopeId": "mt-1-1-17",
        "text": "Abraham zplodil Isáka, Isák Jakuba, Jakub Judu a bratry jeho."
      },
      {
        "verse": 3,
        "pericopeId": "mt-1-1-17",
        "text": "Juda pak zplodil Faresa a Zaru z Tamary, Fares zplodil Esrona, Esron Arama,"
      },
      {
        "verse": 4,
        "pericopeId": "mt-1-1-17",
        "text": "Aram Aminadaba, Aminadab Naasona, Naason Salmona,"
      },
      {
        "verse": 5,
        "pericopeId": "mt-1-1-17",
        "text": "Salmon Booza z Rahaby, Booz pak zplodil Obéda z Rúty, Obéd Jessea,"
      },
      {
        "verse": 6,
        "pericopeId": "mt-1-1-17",
        "text": "Jesse Davida krále, David pak král zplodil Šalomouna z té, která bývala Uriášovou,"
      },
      {
        "verse": 7,
        "pericopeId": "mt-1-1-17",
        "text": "Šalomoun zplodil Roboama, Roboam Abiama, Abiam Asu,"
      },
      {
        "verse": 8,
        "pericopeId": "mt-1-1-17",
        "text": "Asa Josafata, Josafat Jorama, Joram Oziáše,"
      },
      {
        "verse": 9,
        "pericopeId": "mt-1-1-17",
        "text": "Oziáš Joatam a, Joatam Achaza, Achaz Ezechiáše,"
      },
      {
        "verse": 10,
        "pericopeId": "mt-1-1-17",
        "text": "Ezechiáš Manassa, Manasses Amona, Amon Josiáše,"
      },
      {
        "verse": 11,
        "pericopeId": "mt-1-1-17",
        "text": "Josiáš pak zplodil Jechoniáše a bratry jeho za stěhování babylonského."
      },
      {
        "verse": 12,
        "pericopeId": "mt-1-1-17",
        "text": "A postehování babylonském Jechoniáš zplodil Salatiele, Salatiel Zorobábele,"
      },
      {
        "verse": 13,
        "pericopeId": "mt-1-1-17",
        "text": "Zorobábel Abiuda, Abiud Eliakima, Eliakim Azora,"
      },
      {
        "verse": 14,
        "pericopeId": "mt-1-1-17",
        "text": "Azor Sadoka, Sadok Achima, Achim Eliuda,"
      },
      {
        "verse": 15,
        "pericopeId": "mt-1-1-17",
        "text": "Eliud Eleazara, Eleazar Matana, Matan Jakuba,"
      },
      {
        "verse": 16,
        "pericopeId": "mt-1-1-17",
        "text": "Jakub pak zplodil Josefa, muže Marie, z níž se narodil Ježíš, jenž slove Kristus."
      },
      {
        "verse": 17,
        "pericopeId": "mt-1-1-17",
        "text": "Všech tedy rodů od Abrahama až po Davida bylo čtrnáct, od Davida až do stěhování babylonského rodů čtrnáct a od stěhování babylonského až do Krista rodů čtrnáct."
      },
      {
        "verse": 18,
        "pericopeId": "mt-1-18-25",
        "text": "Kristovo narození stalo se takto: Když matka jeho, Maria, byla zasnoubena Josefovi, nalezena jest, prve než se sešli, těhotnou z Ducha svatého."
      },
      {
        "verse": 19,
        "pericopeId": "mt-1-18-25",
        "text": "Josef pak, muž její, jsa spravedlivý, a nechtěje postaviti ji na odiv, odhodlal se propustit ji tajně."
      },
      {
        "verse": 20,
        "pericopeId": "mt-1-18-25",
        "text": "Když však o tom přemýšlel, hle, anděl Páně ukázal se mu ve snách a řekl: „Josefe, synu Davidův, neboj se přijm outi Marii, manželkou svou; neboť co se v ní počalo, z Ducha svatého jest."
      },
      {
        "verse": 21,
        "pericopeId": "mt-1-18-25",
        "text": "Porodí pak syna a dáš mu jméno Ježíš (t. j. Spasitel), neboť on spasí lid svůj od hříchů jejich."
      },
      {
        "verse": 22,
        "pericopeId": "mt-1-18-25",
        "text": "Toto pak všecko se stalo, aby se naplnilo, co bylo pověděno od Pána skrze proroka slovy:"
      },
      {
        "verse": 23,
        "pericopeId": "mt-1-18-25",
        "text": "„Aj, panna počne a porodí syna a nazvou ho jménem Emanuel“, to jest (v překladě) „Snámi Bůh“."
      },
      {
        "verse": 24,
        "pericopeId": "mt-1-18-25",
        "text": "Probudiv se pak Josef ze sna, učinil, jak mu přikázal anděl Páně. I přijal manželku svou,"
      },
      {
        "verse": 25,
        "pericopeId": "mt-1-18-25",
        "text": "ale nepoznal ji, až porodila syna svého prvorozeného, a nazval ho jménem Ježíš."
      }
    ]
  },
  {
    "id": "mt-2",
    "bookId": "mt",
    "bookName": "Matouš",
    "chapter": 2,
    "title": "Kapitola 2",
    "subtitle": "Mudrci od východu, útěk do Egypta a návrat do Nazareta",
    "translationName": MATTHEW_TRANSLATION_NAME,
    "translationNote": MATTHEW_TRANSLATION_NOTE,
    "pericopes": [
      {
        "id": "mt-2-1-12",
        "rangeLabel": "Mt 2,1–12",
        "title": "Klanění mudrců z Východu v Betlemě",
        "summary": "Pohánští hvězdopravci přicházejí z daleka poklonit se novorozenému králi se zlatem, kadidlem a myrhou.",
        "context": "Zatímco znalci Písma v Jerusalemu znají proroka Micheáše (Mich 5,1) zpaměti, nevydají se ani pár kilometrů do Betléma. Přicházejí však mudrci z pohanských národů. Zlato vyznává krále, kadidlo Boha a myrha předjímá smrtelnou oběť.",
        "catholicTradition": "Slavnost Zjevení Páně (6. ledna) slaví v těchto mudrcích prvotiny pohanských národů pozvaných ke spáse: Bůh promlouvá k hledajícím lidem i skrze jejich poctivé hledání v přírodě a hvězdách, a dovádí je k Písmu a k Dítěti v náručí Matky.",
        "lectioDivinaQuestion": "Nehrozí mi někdy, že znám náboženské odpovědi zpaměti jako jerusalemští učenci, ale zapomínám se pohnout z místa?",
        "prayerImpulse": "Pane Ježíši, Tys světlo pro všechny národy; dej nám oči hledajících mudrců a srdce pokorné ke klanění.",
        "crossReferences": [
          "Mich 5,1",
          "Iz 60,1–6",
          "Ž 72,10–11",
          "Num 24,17"
        ]
      },
      {
        "id": "mt-2-13-23",
        "rangeLabel": "Mt 2,13–23",
        "title": "Útěk do Egypta, betlémská neviňátka a Nazaret",
        "summary": "Svatá rodina prchá před Herodovou krutostí do Egypta a po návratu se usazuje v nenápadném galilejském Nazaretu.",
        "context": "Matouš čte Ježíšovo dětství ve světle dějin Izraele: tak jako kdysi král faraon hubil novorozence a Mojžíš odešel z Egypta, tak i Boží Syn prochází vyhnanstvím, aby v něm Izrael začal znovu (Oz 11,1; Jer 31,15). Nazaret byl malou vesnicí bez zmínky ve Starém zákoně.",
        "catholicTradition": "Betlémská neviňátka uctívá církev 28. prosince jako první mučedníky pro Krista. Útěk do Egypta pak ukazuje svatou rodinu v údělu běženců a učí církev solidaritě s pronásledovanými a bezbrannými.",
        "lectioDivinaQuestion": "Kde dnes vnímám skrytou hodnotu nenápadného „nazaretského“ života v rodině a práci?",
        "prayerImpulse": "Bože, ochraňuj pronásledované a nevinné a posvěcuj naše všední dny v tichosti Nazareta.",
        "crossReferences": [
          "Oz 11,1",
          "Jer 31,15",
          "Ex 1,22–2,10"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "mt-2-diff-nazaret",
        "pericopeId": "mt-2-13-23",
        "verseStart": 22,
        "verseEnd": 23,
        "rangeLabel": "Mt 2,22–23",
        "questionTitle": "Kde v prorocích je psáno „Nazaretským slouti bude“, když se jméno Nazaret ve Starém zákoně nevyskytuje?",
        "shortHint": "Slovní hříčka s hebrejským slovem nécer (výhonek) z Izaiáše 11,1 a obecný souhrn prorocké tradice.",
        "paragraphs": [
          "Závěrečný 23. verš 2. kapitoly překvapí každého, kdo hledá citát v knihách Starého zákona: „aby se naplnilo, co bylo předpověděno skrze proroky: že Nazaretským slouti bude.“ Město Nazaret totiž ve Starém zákoně nikdy zmíněno není.",
          "Všimněme si nejprve, že Matouš nepíše „skrze proroka“ v jednotném čísle, ale obecně „skrze proroky“ (v množném čísle). Vyjadřuje tak souhrnný motiv celé prorocké tradice, že Mesiáš vyjde ze skromnosti a opovržení (srov. Iz 53,2–3), jak ostatně ilustruje pozdější námitka v Jan 1,46: „Může z Nazareta vzejít něco dobrého?“",
          "Zároveň biblisté poukazují na slovní souvislost s proslulým mesiášským proroctvím Izaiáše 11,1: „Vyjde proutek z pařezu Jesse a výhonek (hebrejsky nécer) vyraší z jeho kořenů.“ Podle téhož kořene dostalo své jméno i městečko Nazaret – pro židovského čtenáře tak bylo krásným znamením, že opovrhovaný „Nazaretský“ je onen zaslíbený Davidův výhonek."
        ],
        "keyTakeaway": "Nejde o doslovný citát jedné věty, nýbrž o odkaz na souhrn proroků a hebrejskou slovní souvislost s mesiášským „výhonkem“ (nécer) u Izaiáše 11,1."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "pericopeId": "mt-2-1-12",
        "text": "dyž se tedy Ježíš narodil v Betlemě judském"
      },
      {
        "verse": 2,
        "pericopeId": "mt-2-1-12",
        "text": "a dnů Heroda krále, hle, mu drci od východu přišli do Jerusalem a, 'řk řkouce: „Kde je ten novorozený král židovský? Neboť viděli jsme hvězdu jeho na východě, i přišli jsme poklonit se jemu.“"
      },
      {
        "verse": 3,
        "pericopeId": "mt-2-1-12",
        "text": "Uslyšev to král Herodes, vzrušil se a všechen Jerusalem s ním."
      },
      {
        "verse": 4,
        "pericopeId": "mt-2-1-12",
        "text": "I shromáždiv všecky velekněze a znalce Písma v lidu, tázal se jich, kde se má Mesiáš naroditi."
      },
      {
        "verse": 5,
        "pericopeId": "mt-2-1-12",
        "text": "Oni mu řekli: „V Betlemě judském; neboť takto je psáno skrze proroka:"
      },
      {
        "verse": 6,
        "pericopeId": "mt-2-1-12",
        "text": "A ty, Betleme, území judské, nikoli nejsi nejmenší mezi knížecími městy judskými: neboť z tebe vyjde vévoda, který bude spravovati lid můj israelský."
      },
      {
        "verse": 7,
        "pericopeId": "mt-2-1-12",
        "text": "Tu Herodes povolal tajně mudrce, vyptal se jich bedlivě na čas, kdy hvězda svítila,"
      },
      {
        "verse": 8,
        "pericopeId": "mt-2-1-12",
        "text": "poslal je do Betlema a řekl: „Jděte a ptejte se bedlivě na to děťátko; a když je naleznete, oznamte mi, abych i já přišel a klaněl se mu.“"
      },
      {
        "verse": 9,
        "pericopeId": "mt-2-1-12",
        "text": "Oni vyslechše krále, odjeli; a hle, hvězda, kterou byli uzřeli na východě, předcházela je, až přišedši stanula nad místem, kde bylo dítě."
      },
      {
        "verse": 10,
        "pericopeId": "mt-2-1-12",
        "text": "Uzřevše hvězdu, zaradovali se radostí velmi velikou."
      },
      {
        "verse": 11,
        "pericopeId": "mt-2-1-12",
        "text": "I všedše do domu, nalezli dítko s Marií, matkou jeho, a padše, klaněli se jemu, a Otevřevše poklady své, obětovali mu dary: zlato, kadidlo a myrhu."
      },
      {
        "verse": 12,
        "pericopeId": "mt-2-1-12",
        "text": "A dostavše napomenutí ve snách, aby se nevraceli k Herodovi, vrátili se jinou cestou do své země."
      },
      {
        "verse": 13,
        "pericopeId": "mt-2-13-23",
        "text": "Když odešli, hle, anděl Páně ukázal se ve snách Josefovi a řekl: „Vstaň a vezmi dítě i matku jeho a utec do Egypta, a pobuď tam, až ti povím; neboť Herodes bude hledati dítě, aby je zahubil.“"
      },
      {
        "verse": 14,
        "pericopeId": "mt-2-13-23",
        "text": "On vstav, vzal dítě i matku jeho v noci a odešel do Egypta,"
      },
      {
        "verse": 15,
        "pericopeId": "mt-2-13-23",
        "text": "a byl tam až do smrti Herodovy, aby se splnilo, co bylo pověděno od Pána skrze proroka slovy: „Z Egypta povolal jsem syna svého.“"
      },
      {
        "verse": 16,
        "pericopeId": "mt-2-13-23",
        "text": "Tu Herodes vida, že byl oklamán o mudrců, rozhněval se náram ně, a poslav (vojíny), dal usmrtit všecky chlapecky, kteří byli v Betlemě i ve všech končinách jeho ode dvou let a níže podle času, který vyzvěděl na mudrcích."
      },
      {
        "verse": 17,
        "pericopeId": "mt-2-13-23",
        "text": "Tehdy se splnilo, co bylo pověděno skrze proroka Jeremiáše slovy:"
      },
      {
        "verse": 18,
        "pericopeId": "mt-2-13-23",
        "text": "„Hlas v Rámě bylo slyšet, pláč a kvílení mnoho: Ráchel to plakala nad syny svými, a nedávala se potěšiti, poněvadž jich není.“"
      },
      {
        "verse": 19,
        "pericopeId": "mt-2-13-23",
        "text": "Když Herodes umřel, hle, anděl Páně ukázal se ve snách Josefovi v Egyptě"
      },
      {
        "verse": 20,
        "pericopeId": "mt-2-13-23",
        "text": "a řekl: „Vstaň a vezmi dítě i matku jeho a jdi do země Israelské; neboť zemřeli ti, kteří ukládali o život dítěte.“"
      },
      {
        "verse": 21,
        "pericopeId": "mt-2-13-23",
        "text": "I vstal, vzal dítě i matku jeho a vešel do země Israelské."
      },
      {
        "verse": 22,
        "pericopeId": "mt-2-13-23",
        "text": "Když však uslyšel, že Archelaus kraluje v Judsku místo otce svého Heroda, obával se tam jíti, a byv napomenut ve snách, obrátil se do krajin galilejských."
      },
      {
        "verse": 23,
        "pericopeId": "mt-2-13-23",
        "text": "Přišed, bydlel v městě, které slove Nazaret, aby se naplnilo, co bylo předpověděno skrze proroky, že Nazaretským slouti bude."
      }
    ]
  },
  {
    "id": "mt-3",
    "bookId": "mt",
    "bookName": "Matouš",
    "chapter": 3,
    "title": "Kapitola 3",
    "subtitle": "Kázání Jana Křtitele a křest Ježíše v Jordáně",
    "translationName": MATTHEW_TRANSLATION_NAME,
    "translationNote": MATTHEW_TRANSLATION_NOTE,
    "pericopes": [
      {
        "id": "mt-3-1-12",
        "rangeLabel": "Mt 3,1–12",
        "title": "Hlas na poušti a výzva k pravému pokání",
        "summary": "Jan Křtitel volá po změně srdce a varuje před falešnou jistotou vnějšího původu.",
        "context": "Jan vystupuje na poušti u Jordánu v oděvu proroka Eliáše. Fariseům a saduceům bere výmluvu „otce máme Abrahama“: Bůh si může vzkřísit syny i z říčních kamenů. Obraz vějičky na mlatě ohlašuje soud oddělující zrno od plev.",
        "catholicTradition": "Adventní liturgie každoročně staví před církev Jana Křtitele s jeho výzvou k „ovoci hodnému pokání“: obrácení nespočívá jen ve slovech lítosti, ale v konkrétní změně činů a pokory.",
        "lectioDivinaQuestion": "Na jaké vnější zásluhy nebo zvyky někdy spoléhám místo skutečného obrácení srdce?",
        "prayerImpulse": "Pane, proměň mou pohodlnost v upřímné pokání, které přináší dobré ovoce.",
        "crossReferences": [
          "Iz 40,3",
          "2 Král 1,8",
          "Mk 1,2–8",
          "Lk 3,1–17"
        ]
      },
      {
        "id": "mt-3-13-17",
        "rangeLabel": "Mt 3,13–17",
        "title": "Křest Ježíšův v Jordánu a zjevení Trojice",
        "summary": "Jan se brání pokřtít Ježíše, ale Pán jej žádá o poslušnost „všeliké spravedlnosti“ a zjevuje se Otec i Duch.",
        "context": "Jedině Matouš zachovává krátký rozhovor mezi Janem a Ježíšem před vstupem do vody. Slovo „spravedlnost“ (dikaiosyné) znamená u Matouše především věrné naplnění Boží spasné vůle. Otevřená nebesa, holubice a hlas Otce zahajují novou smlouvu.",
        "catholicTradition": "Svátek Křtu Páně připomíná teofanii Nejsvětější Trojice a posvěcení všech vod ke křtu věřících (KKC 535–537): Ježíš bere na svá ramena osud hříšníků, aby jim otevřel nebe.",
        "lectioDivinaQuestion": "Slyším ve svém křtu Otcův hlas přijetí, nebo se snažím Boží lásku teprve pracně vybojovat?",
        "prayerImpulse": "Sláva Otci i Synu i Duchu svatému; děkuji za dar křtu, kterým jsi mě přijal za své dítě.",
        "crossReferences": [
          "Ž 2,7",
          "Iz 42,1",
          "Mk 1,9–11",
          "Lk 3,21–22"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "mt-3-diff-spravedlnost",
        "pericopeId": "mt-3-13-17",
        "verseStart": 14,
        "verseEnd": 15,
        "rangeLabel": "Mt 3,14–15",
        "questionTitle": "Co znamená Ježíšova odpověď Janovi: „tak sluší nám vyplniti všelikou spravedlnost“?",
        "shortHint": "Naplnění Božího plánu spásy skrze solidaritu s hříšníky.",
        "paragraphs": [
          "Jan Křtitel cítil posvátný nesoulad: jeho křest byl pro kající hříšníky, kdežto Ježíš je svatý a mocnější než on. Proč tedy Ježíš říká „Nechej nyní; neboť tak sluší nám vyplniti všelikou spravedlnost“?",
          "V Matoušově evangeliu neznamená slovo „spravedlnost“ jen soudní bezúhonnost, nýbrž věrnou poslušnost Božímu spasnému plánu v celé šíři. Jak připomíná Sýkorův tištěný komentář, jde o „odvěký úradek, který Bůh pro spásu lidí stanovil“ (v zobrazeném textu verše 3,15 zůstal z předlohy přepis „správnost“). Součástí tohoto Božího záměru bylo, aby Mesiáš nestál pyšně nad hříšníky, ale sestoupil přímo k nim jako Trpící služebník.",
          "Ježíš navíc říká „sluší nám“ – zahrnuje tím Jana i sebe do společné služby Boží vůli. Jan má ještě na okamžik posloužit rukou předchůdce, aby mohl být svědkem sestoupení Ducha a hlasu Otce."
        ],
        "keyTakeaway": "„Všeliká spravedlnost“ znamená plné přijetí Božího plánu spásy, v němž se bezhříšný Kristus z lásky staví na místo hříšných lidí."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "pericopeId": "mt-3-1-12",
        "text": "V tom čase vystoupil Jan Křtitel a kázal na poušti judské:"
      },
      {
        "verse": 2,
        "pericopeId": "mt-3-1-12",
        "text": "„Čiňte pokání, neboť se přiblížilo království nebeské.“"
      },
      {
        "verse": 3,
        "pericopeId": "mt-3-1-12",
        "text": "To je totiž ten, jenž byl předpověděn od proroka Isaiáše slovy: „Hlas volajícího na poušti: připravte cestu Páně, rovné čiňte stezky jeho.“"
      },
      {
        "verse": 4,
        "pericopeId": "mt-3-1-12",
        "text": "Sám pak Jan měl roucho ze srsti velbloudí a pás kožený kolem svých beder; pokrmem byly mu kobylky a lesní med."
      },
      {
        "verse": 5,
        "pericopeId": "mt-3-1-12",
        "text": "Tu vycházel k němu Jerusalem a veškeré Judsko i Pojordání"
      },
      {
        "verse": 6,
        "pericopeId": "mt-3-1-12",
        "text": "a byli křtěni od něho v Jordáně, vyznávajíce hříchy své."
      },
      {
        "verse": 7,
        "pericopeId": "mt-3-1-12",
        "text": "Uzřev mnohé z fariseů a saduceů, kterak přicházejí ke křtu jeho, řekl jim: „Pokolení zmijí, kdo vám ukázal, abyste utekli budoucímu hněvu?"
      },
      {
        "verse": 8,
        "pericopeId": "mt-3-1-12",
        "text": "Přinášejte tedy ovoce hodné pokání,"
      },
      {
        "verse": 9,
        "pericopeId": "mt-3-1-12",
        "text": "a nemyslete, že můžete říkati sami u sebe: Otce máme Abrahama; neboť pravím vám, že Bůh může z kamení tohoto vzbuditi syny Abrahamovy."
      },
      {
        "verse": 10,
        "pericopeId": "mt-3-1-12",
        "text": "Již přiložena jest sekera ke kořeni stromů: každý tedy strom, který nenese dobrého ovoce, bude vyťat a na oheň uvržen."
      },
      {
        "verse": 11,
        "pericopeId": "mt-3-1-12",
        "text": "Já křtím vás vodou k pokání, ale ten, jenž přijde po mně, mocnější jest než já; a já nejsem hoden ponášet obuvi jeho. On bude vás křtíti Duchem svatým a ohněm."
      },
      {
        "verse": 12,
        "pericopeId": "mt-3-1-12",
        "text": "Jeho vějička je v ruce jeho, i vyčistí svůj mlat a shromáždí svou pšenici do obilnice, plevy však bude páliti ohněm neuhasitelným."
      },
      {
        "verse": 13,
        "pericopeId": "mt-3-13-17",
        "text": "Tehdy přišel Ježíš z Galileje na Jordá k Janovi, aby od něho byl pokřtěn."
      },
      {
        "verse": 14,
        "pericopeId": "mt-3-13-17",
        "text": "Ale Jan mu bránil řka: „Já mám potřebí pokřtěn býti od tebe, a ty jdeš ke mně?“"
      },
      {
        "verse": 15,
        "pericopeId": "mt-3-13-17",
        "text": "Odpovídaje Ježíš, řekl mu: „Nechej nyní; neboť tak sluší nám vyplniti všelikou správnost.“ I nechal ho."
      },
      {
        "verse": 16,
        "pericopeId": "mt-3-13-17",
        "text": "A když byl Ježíš pokřtěn, vyšel ihned z vody; a hle, otevřela se mu nebesa, i viděl Ducha Božího sestupovati jako holubici a přicházeti na něho."
      },
      {
        "verse": 17,
        "pericopeId": "mt-3-13-17",
        "text": "A ejhle, s nebe pravil hlas: „Tento jest Syn můj milý, v němž se mi zalíbilo.“"
      }
    ]
  },
  {
    "id": "mt-4",
    "bookId": "mt",
    "bookName": "Matouš",
    "chapter": 4,
    "title": "Kapitola 4",
    "subtitle": "Pokušení na poušti, počátek v Galileji a první čtyři učedníci",
    "translationName": MATTHEW_TRANSLATION_NAME,
    "translationNote": MATTHEW_TRANSLATION_NOTE,
    "pericopes": [
      {
        "id": "mt-4-1-11",
        "rangeLabel": "Mt 4,1–11",
        "title": "Trojí pokušení na poušti",
        "summary": "Po čtyřiceti dnech postu odmítá Ježíš chléb ze sobeckého zázraku, okázalé divadlo i smlouvu o světové moci.",
        "context": "Všechny tři Ježíšovy odpovědi pocházejí z knihy Deuteronomium (Dt 8,3; 6,16; 6,13) – z míst, kde kdysi Izrael na poušti selhal v hladu, zkoušení Boha a modloslužbě. Ježíš jako věrný Boží Syn prochází zkouškou vítězně.",
        "catholicTradition": "Na první neděli postní vidí církev v tomto zápase vzor pro každé naše pokušení (KKC 538–540): nepřítel neútočí jen hrubými hříchy, ale svádí ke zneužití Boží moci pro pohodlí, senzaci a světský vliv.",
        "lectioDivinaQuestion": "Které ze tří pokušení – pohodlí na úkor pravdy, testování Boha, nebo touha po moci – na mě nejčastěji klepe?",
        "prayerImpulse": "Pane, když přijde chvíle zkoušky, připomeň mi své slovo a chraň mé srdce v čisté věrnosti Otci.",
        "crossReferences": [
          "Dt 8,3",
          "Dt 6,13.16",
          "Ž 91,11–12",
          "Lk 4,1–13",
          "Žid 4,15"
        ]
      },
      {
        "id": "mt-4-12-25",
        "rangeLabel": "Mt 4,12–25",
        "title": "Světlo v pohanské Galileji a povolání prvních učedníků",
        "summary": "Po zatčení Jana přichází Ježíš do Kafarnaa, volá Petra, Ondřeje, Jakuba a Jana a uzdravuje zástupy ze všech krajů.",
        "context": "Galilea byla pohraničním krajem smíšeným s pohany; už prorok Izaiáš (Iz 8,23–9,1) předpověděl, že právě v temnotě tohoto opomíjeného kraje vzejde veliké světlo. Čtyři rybáři opouštějí sítě a stávají se „rybáři lidí“.",
        "catholicTradition": "Povolání u Galilejského jezera vyjadřuje spojení kontemplace a misie: Ježíš nejprve povolává k osobnímu společenství („Pojďte za mnou“), a z toho pak vyrůstá hlásání evangelia i uzdravující služba všem nemocným.",
        "lectioDivinaQuestion": "Co znamená pro můj dnešek být „světlem“ v prostředí běžné práce nebo rodiny?",
        "prayerImpulse": "Pane Ježíši, Tys světlo v temnotě; veď moje kroky za sebou a učiň mě nástrojem pokoje.",
        "crossReferences": [
          "Iz 8,23–9,1",
          "Mk 1,14–20",
          "Lk 5,1–11"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "mt-4-diff-pokuseni",
        "pericopeId": "mt-4-1-11",
        "verseStart": 5,
        "verseEnd": 9,
        "rangeLabel": "Mt 4,5–9",
        "questionTitle": "Jak mohl ďábel vzít Ježíše na vrchol chrámu a ukázat mu všechna království světa z jedné hory?",
        "shortHint": "Vnitřní duchovní realita pokušení vyjádřená biblickým obrazným líčením.",
        "paragraphs": [
          "Zeměpisně neexistuje na zemi žádná hora, ze které by bylo lidským okem vidět všechna království světa najednou. Také představa, že by ďábel fyzicky vláčel Ježíše vzduchem na chrámové cimbuří, vede čtenáře k otázce, jak scénu chápat.",
          "Katolická exegeze (již od Origena a sv. Tomáše Akvinského až po moderní výklad papeže Benedikta XVI.) zdůrazňuje, že událost pokušení byla hlubokým, skutečným vnitřním duchovním zápasem Ježíšova vědomí a vůle, který evangelisté předávají v názorných obrazech vidění a cesty. Chrám je středem náboženství, hora je místem pohledu na dějiny a moc.",
          "Ježíš navíc sám musel o tomto tajemném zápasu na samotě vyprávět svým učedníkům po poušti, aby jim odhalil, jakou cestou Mesiáš odmítá jít: ani cestou zázračného nasycení bez Boha, ani cestou teatrálního zázraku v chrámě, ani cestou politické moci vykoupené ústupkem zlu."
        ],
        "keyTakeaway": "Obrazy chrámu a vysoké hory líčí skutečný vnitřní zápas Ježíše, v němž odmítl falešné podoby mesiášství a zůstal věrný cestě lásky."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "pericopeId": "mt-4-1-11",
        "text": "Tehdy byl Ježíš uveden na poušť od Ducha, aby pokoušen byl od ďábla."
      },
      {
        "verse": 2,
        "pericopeId": "mt-4-1-11",
        "text": "I postil se čtyřicet dní a čtyřicet nocí a potom zlačněl."
      },
      {
        "verse": 3,
        "pericopeId": "mt-4-1-11",
        "text": "I přistoupil pokušitel a řekl mu: „Jsi-li Syn Boží, rci, ať kameny tyto stanou se chleby.“"
      },
      {
        "verse": 4,
        "pericopeId": "mt-4-1-11",
        "text": "On odpověděl: „Psáno jest: ‚Ne samým chlebem živ je člověk, nýbrž každým slovem, které vychází z úst Božích.‘“"
      },
      {
        "verse": 5,
        "pericopeId": "mt-4-1-11",
        "text": "Tu pojal ho ďábel do svatého města, postavil ho na vrchol chrámu"
      },
      {
        "verse": 6,
        "pericopeId": "mt-4-1-11",
        "text": "„Jestliže jsi Syn Boží, vrhni se dolů; neboť psáno jest: ‚Andělům svým přikázal o tobě, a na ruce uchopí tebe, abys snad nenarazil na kámen nohou svou.‘“"
      },
      {
        "verse": 7,
        "pericopeId": "mt-4-1-11",
        "text": "Dí jemu Ježíš: „Také je psáno: ‚Nebudeš pokoušeti Pána Boha svého.‘“"
      },
      {
        "verse": 8,
        "pericopeId": "mt-4-1-11",
        "text": "Opět pojal ho ďábel na horu velmi vysokou, ukázal mu všecka království světa i nádheru jejich"
      },
      {
        "verse": 9,
        "pericopeId": "mt-4-1-11",
        "text": "a řekl: „Toto všecko ti dám, jestliže padna, budeš se mi klaněti.“"
      },
      {
        "verse": 10,
        "pericopeId": "mt-4-1-11",
        "text": "Tu řekl mu Ježíš: „Odejdi, satane, neboť je psáno: ‚Pánu Bohu svému budeš se klaněti a jeho jediného ctíti.‘“"
      },
      {
        "verse": 11,
        "pericopeId": "mt-4-1-11",
        "text": "I opustil ho ďábel a hle, andělé přistoupili a sloužili mu."
      },
      {
        "verse": 12,
        "pericopeId": "mt-4-12-25",
        "text": "Když pak Ježíš uslyšel, že Jan byl uvězněn, odebral se do Galileje"
      },
      {
        "verse": 13,
        "pericopeId": "mt-4-12-25",
        "text": "a opustiv Nazaret, přišel do Kafarnaa přímořského v končinách zabulonských a neftalimských a usídlil se (tam ),"
      },
      {
        "verse": 14,
        "pericopeId": "mt-4-12-25",
        "text": "aby se splnilo, co bylo pověděno skrze proroka Isaiáše slovy:"
      },
      {
        "verse": 15,
        "pericopeId": "mt-4-12-25",
        "text": "„Země zabulonská a země neftalimská při moři, Zajordánsko, Galilea pohanská,"
      },
      {
        "verse": 16,
        "pericopeId": "mt-4-12-25",
        "text": "lid, který seděl ve tmě, uzřel světlo veliké, a těm, kteří seděli v krajině smrtného stínu, vzešlo světlo.“"
      },
      {
        "verse": 17,
        "pericopeId": "mt-4-12-25",
        "text": "Od toho času počal Ježíš hlásati: „Čiňte pokání, neboť se přiblížilo království nebeské.“"
      },
      {
        "verse": 18,
        "pericopeId": "mt-4-12-25",
        "text": "Chodě pak podle moře Galilejského, spatřil dva bratry, Šimona, jenž slove Petr, a Ondřeje, bratra jeho, ani pouštějí síť do moře, neboť byli rybáři."
      },
      {
        "verse": 19,
        "pericopeId": "mt-4-12-25",
        "text": "I řekl jim: „Pojďte za mnou, a učiním vás rybáři lidí.“"
      },
      {
        "verse": 20,
        "pericopeId": "mt-4-12-25",
        "text": "A oni hned zanechali sítě a šli za ním."
      },
      {
        "verse": 21,
        "pericopeId": "mt-4-12-25",
        "text": "A vzdáliv se odtud, spatřil jiné dva bratry, Jakuba (syna) Zebedeova a Jana, bratra jeho, na lodi se Zebedeem, otcem jejich, kterak spravují své sítě; i povolal je."
      },
      {
        "verse": 22,
        "pericopeId": "mt-4-12-25",
        "text": "A oni hned zanechali loď i otce svého a šli za ním."
      },
      {
        "verse": 23,
        "pericopeId": "mt-4-12-25",
        "text": "I obcházel Ježíš celou Galileji, uče v synagogách jejich a hlásaje evangelium o království a uzdravuje všelikou nemoci všeliký neduh v lidu."
      },
      {
        "verse": 24,
        "pericopeId": "mt-4-12-25",
        "text": "A roznesla se pověst o něm po celé Syrii. I přivedli (a přinesli) k němu všecky chorobné: rozličnými neduhy a mukami sklíčené, i posedlé a náměsíčné a ochrnulé. A uzdravil je."
      },
      {
        "verse": 25,
        "pericopeId": "mt-4-12-25",
        "text": "I šly za ním veliké zástupy z Galileje a z Desítiměstí, i z Jerusalema a Judska a ze Zajordánska."
      }
    ]
  },
  {
    "id": "mt-5",
    "bookId": "mt",
    "bookName": "Matouš",
    "chapter": 5,
    "title": "Kapitola 5",
    "subtitle": "Horský proslov I: Blahoslavenství, Zákon a dokonalost lásky",
    "translationName": MATTHEW_TRANSLATION_NAME,
    "translationNote": MATTHEW_TRANSLATION_NOTE,
    "pericopes": [
      {
        "id": "mt-5-1-16",
        "rangeLabel": "Mt 5,1–16",
        "title": "Osm blahoslavenství, sůl země a světlo světa",
        "summary": "Ježíš usedá na hoře jako nový Zákonodárce a vyhlašuje štěstí chudých duchem, tichých, milosrdných a tvůrců pokoje.",
        "context": "Tak jako Mojžíš přijal Desatero na hoře Sinaj, Ježíš usedá na galilejském návrší a odhaluje tvář Božího království. Blahoslavenství nejsou jen příkazy, ale nejprve popis samotného Krista a ujištění, že chudí, plačící a pronásledovaní stojí v Boží přízni.",
        "catholicTradition": "Katechismus (KKC 1716–1724) nazývá Blahoslavenství jádrem Ježíšova kázání a portrétem křesťanského života. Církev je čte na slavnost Všech svatých jako program svatosti pro každého pokřtěného.",
        "lectioDivinaQuestion": "Které z osmi blahoslavenství se dnes nejvíce dotýká mé současné životní situace?",
        "prayerImpulse": "Pane, učiň moje srdce chudé před Tebou, tiché k bližním a hladové po spravedlnosti.",
        "crossReferences": [
          "Iz 61,1–3",
          "Ž 37,11",
          "Lk 6,20–26"
        ]
      },
      {
        "id": "mt-5-17-37",
        "rangeLabel": "Mt 5,17–37",
        "title": "Naplnění Zákona: hněv, čistota srdce, manželství a pravdomluvnost",
        "summary": "Ježíš Zákon neruší, ale prohlubuje od vnějších skutků až ke kořeni lidského srdce.",
        "context": "Věroučný vzorec „Slyšeli jste, že bylo řečeno… Já však pravím vám“ odhaluje Ježíšovu jedinečnou božskou autoritu nad Tórou. Nezůstává jen u zákazu vraždy či cizoložství, ale léčí hněv, pohrdání, žádostivost očí, svévolný rozvod a přísahy zakrývající lež.",
        "catholicTradition": "Větší spravedlnost než u zákoníků (5,20) není přísnějším počtem předpisů, ale milostí nového srdce (KKC 1965–1974). Výzva k smíření před obětí na oltáři učí, že bohoslužba je neoddělitelná od odpuštění bratru.",
        "lectioDivinaQuestion": "Neodkládám usmíření s člověkem, kterého jsem zranil, zatímco si plním své zbožné povinnosti?",
        "prayerImpulse": "Pane, očisti prameny mých myšlenek a slov, aby mé „ano“ bylo pravdivé „ano“.",
        "crossReferences": [
          "Ex 20,13–14",
          "Jer 31,33",
          "Jak 5,12"
        ]
      },
      {
        "id": "mt-5-38-48",
        "rangeLabel": "Mt 5,38–48",
        "title": "Překonání odplaty a láska k nepřátelům",
        "summary": "Místo koloběhu „oko za oko“ učí Ježíš štědrému dobru a lásce k nepřátelům podle obrazu nebeského Otce.",
        "context": "Starozákonní „oko za oko“ (Ex 21,24) bylo původně zákonným omezením pomsty, aby za jedno zranění nebyla vyvražděna celá rodina. Ježíš jde mnohem dál: přetrhává řetěz zla dobrem, trpělivostí a modlitbou za ty, kdo ubližují.",
        "catholicTradition": "Vrcholný verš „Buďte tedy dokonalí, jak i Otec váš nebeský jest“ (5,48) znamená u Matouše (srov. Lk 6,36 „buďte milosrdní“) dokonalost neomezené lásky, která dává slunce a déšť všem bez rozdílu. Také církevní učení o sebeobraně chápe „nastavení druhé tváře“ jako postoj srdce zbaveného msty.",
        "lectioDivinaQuestion": "Za koho obtížného ve svém životě se mohu dnes v tichosti pomodlit místo vnitřního rozhořčení?",
        "prayerImpulse": "Nebeský Otče, dej mi kousek své velkorysosti, abych na nelaskavost neodpovídal chladem.",
        "crossReferences": [
          "Ex 21,24",
          "Lv 19,18",
          "Lk 6,27–36",
          "Řím 12,17–21"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "mt-5-diff-rozvod",
        "pericopeId": "mt-5-17-37",
        "verseStart": 31,
        "verseEnd": 32,
        "rangeLabel": "Mt 5,31–32",
        "questionTitle": "Dovoluje Matoušův obrat „vyjma pro smilství“ rozvod, když Marek a Lukáš manželství zcela zakazují rozlučovat?",
        "shortHint": "Výklad takzvané Matoušovy klauzule (porneia) v katolické tradici.",
        "paragraphs": [
          "Zatímco sv. Marek (Mk 10,11–12), sv. Lukáš (Lk 16,18) i sv. Pavel (1 Kor 7,10–11) formulují Ježíšův zákaz rozluky bez jakékoli výjimky, Matouš v 5,32 (a znovu v 19,9) vkládá slova „vyjma pro smilství“ (řecky porneia). Proč je zde tento rozdíl?",
          "Katoličtí exegeté si povšimli, že Matouš nepoužívá běžné řecké slovo pro manželskou nevěru (moicheia), ale termín porneia, kterým židovští křesťané často označovali neplatná či nedovolená spojení (např. manželství v zakázaných stupních příbuzenství podle Lv 18 nebo nezákonné soužití, jak jej zmiňují Sk 15,20 a 1 Kor 5,1).",
          "Druhý klasický výklad připouští rozdělení společné domácnosti (odloučení od stolu a lože) v případě těžké a trvalé nevěry, aniž by tím však zanikl původní manželský svazek a vzniklo právo na nový sňatek za života druhého partnera – což výslovně potvrzuje i druhá polovina 32. verše: „a kdo si vezme propuštěnou, cizoloží“."
        ],
        "keyTakeaway": "Vsuvka „vyjma pro smilství“ se netýká práva na druhý sňatek po rozvodu, nýbrž neplatných spojení či bolestného odloučení při zachování nerozlučitelnosti manželství."
      },
      {
        "id": "mt-5-diff-dokonali",
        "pericopeId": "mt-5-38-48",
        "verseStart": 38,
        "verseEnd": 48,
        "rangeLabel": "Mt 5,38–48",
        "questionTitle": "Nevede výzva „Neodpírejte zlému“ k bezbrannosti před násilím a není „Buďte dokonalí“ nesplnitelný ideál?",
        "shortHint": "Rozlišení osobní msty a obrany slabých; dokonalost jako milosrdenství.",
        "paragraphs": [
          "Když Ježíš říká „neodpírejte zlému“ a „udeří-li tě kdo na pravou tvář, nastav mu i druhou“, nekáže podřídit se pasivně bezpráví páchanému na druhých lidech ani neruší povinnost spravedlivé ochrany rodiny či obce (KKC 2263–2265). V biblickém kontextu jde o ránu na tvář hřbetem ruky jako gesto pohrdání a osobní urážky: křesťan nemá oplácet urážku urážkou ani se mstít u soudu pro osobní uraženou čest.",
          "Také příkaz 48. verše „Buďte tedy dokonalí, jak i Otec váš nebeský jest“ by bez souvislosti zněl jako drtivá zátěž perfekcionismu. Hned předchozí verše ale ukazují, v čem tato Otcova dokonalost spočívá: Otec dává vycházet slunci na zlé i dobré a posílá déšť spravedlivým i nespravedlivým.",
          "Lukášovo paralelní místo proto překládá tentýž Ježíšův výrok slovy: „Buďte milosrdní, jako je milosrdný váš Otec“ (Lk 6,36). Být dokonalý znamená nemít hranice v lásce a nevylučovat z dobrého přání ani nepřátele."
        ],
        "keyTakeaway": "Ježíš zakazuje osobní mstu, nikoli ochranu bližních; a Boží dokonalost není chladný perfekcionismus, ale štědré milosrdenství ke všem."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "pericopeId": "mt-5-1-16",
        "text": "Uzřev pak Ježíš zástupy, vystoupil na horu, a když se posadil, přistoupili k němu učedníci jeho."
      },
      {
        "verse": 2,
        "pericopeId": "mt-5-1-16",
        "text": "I otevřel ústa a učil je takto:"
      },
      {
        "verse": 3,
        "pericopeId": "mt-5-1-16",
        "text": "Blahoslaveni chudí duchem, neboť jejich je království nebeské."
      },
      {
        "verse": 4,
        "pericopeId": "mt-5-1-16",
        "text": "Blahoslaveni tiší, neboť oni zemí vládnouti budou."
      },
      {
        "verse": 5,
        "pericopeId": "mt-5-1-16",
        "text": "Blahoslaveni lkající, neboť oni potěšeni budou."
      },
      {
        "verse": 6,
        "pericopeId": "mt-5-1-16",
        "text": "Blahoslaveni, kteří lační a žízní po spravedlnosti, neboť oni nasyceni budou."
      },
      {
        "verse": 7,
        "pericopeId": "mt-5-1-16",
        "text": "Blahoslaveni milosrdní, neboť oni milosrdenství dojdou."
      },
      {
        "verse": 8,
        "pericopeId": "mt-5-1-16",
        "text": "Blahoslaveni čistého srdce, neboť oni Boha viděti budou."
      },
      {
        "verse": 9,
        "pericopeId": "mt-5-1-16",
        "text": "Blahoslaveni pokojní, neboť oni synové Boží slouti budou."
      },
      {
        "verse": 10,
        "pericopeId": "mt-5-1-16",
        "text": "Blahoslaveni, kteří protivenství trpí pro spravedlnost, neboť jejich je království nebeské."
      },
      {
        "verse": 11,
        "pericopeId": "mt-5-1-16",
        "text": "Blahoslaveni jste, když pro mnebudou vás tupiti a pronásledovati a mluviti všecko zlé proti vám lhouce;"
      },
      {
        "verse": 12,
        "pericopeId": "mt-5-1-16",
        "text": "radujte se a plesejte, neboť odplata vaše hojná je v nebesích. Tak zajisté pronásledovali proroky, kteří byli před vámi."
      },
      {
        "verse": 13,
        "pericopeId": "mt-5-1-16",
        "text": "Vy jste sůl země: jestliže sůl se zkazí, čím bude osolena? K ničemu nehodí se již, leč ji vyhodit ven a nechat pošlapat od lidí."
      },
      {
        "verse": 14,
        "pericopeId": "mt-5-1-16",
        "text": "Vy jste světlo světa. Nemůže se ukryti město na hoře ležící."
      },
      {
        "verse": 15,
        "pericopeId": "mt-5-1-16",
        "text": "Aniž rozsvěcují svíci a kladou ji pod kbelík, nýbrž na svícen, aby svítila všem, kteří jsou v domě."
      },
      {
        "verse": 16,
        "pericopeId": "mt-5-1-16",
        "text": "Tak svěť světlo vaše před lidmi, ať vidí skutky vaše dobré a velebí Otce vašeho, jenž je v nebesích."
      },
      {
        "verse": 17,
        "pericopeId": "mt-5-17-37",
        "text": "Tak svěť světlo vaše před lidmi, ať vidí skutky vaše dobré a velebí Otce vašeho, jenž je v nebesích.“ Nedomnívejte se, že jsem přišel zrušit zákon nebo proroky; nepřišel jsem zrušit, nýbrž naplnit."
      },
      {
        "verse": 18,
        "pericopeId": "mt-5-17-37",
        "text": "Vpravdě zajisté pravím vám: dokud nepomine nebe a země, nepomine jediné písmě nebo jediná čárka ze zákona, až se všecko stane."
      },
      {
        "verse": 19,
        "pericopeId": "mt-5-17-37",
        "text": "Kdo by tedy zrušil je den z příkazů těchto nejmenších a vyučil tak lidi, nejmenším bude v království nebeském; kdo by však je činil a jim učil, ten bude velikým v království nebeském."
      },
      {
        "verse": 20,
        "pericopeId": "mt-5-17-37",
        "text": "Neboť pravím vám: nebude-li hojnější spravedlnost vaše než zákoníků a fariseů, nevejdete do království nebeského."
      },
      {
        "verse": 21,
        "pericopeId": "mt-5-17-37",
        "text": "Slyšeli jste, že bylo řečeno starým: „Nezabiješ! Kdo by zabil, propadne soudu.“"
      },
      {
        "verse": 22,
        "pericopeId": "mt-5-17-37",
        "text": "Já však pravím vám, že každý, kdo se hněvá na bratra svého, propadne soudu. Kdo by však řekl bratru svému „hlupáku“, propadne veleradě, a kdo by řekl „blázne“, propadne pekelnému ohni."
      },
      {
        "verse": 23,
        "pericopeId": "mt-5-17-37",
        "text": "Přinášíš-li tedy dar svůj k oltáři a tam se rozpomeneš, že bratr tvůj má něco proti tobě,"
      },
      {
        "verse": 24,
        "pericopeId": "mt-5-17-37",
        "text": "zanechej tam dar svůj před oltářem a jdi prve, smiř se s bratrem svým a potom přijda, obětuj dar svůj."
      },
      {
        "verse": 25,
        "pericopeId": "mt-5-17-37",
        "text": "Srovnej se s protivníkem svým rychle, dokud jsi s ním na cestě, aby tě snad nevydal protivník soudci, a soudce vydal by tě biřicovi a byl bys uvržen do vězení."
      },
      {
        "verse": 26,
        "pericopeId": "mt-5-17-37",
        "text": "Vpravdě pravím tobě, nevyjdeš odtud, dokud nevrátíš poslední haléř."
      },
      {
        "verse": 27,
        "pericopeId": "mt-5-17-37",
        "text": "Slyšeli jste, že řečeno je starým: „Nezcizoložíš“."
      },
      {
        "verse": 28,
        "pericopeId": "mt-5-17-37",
        "text": "Já však pravím vám, že každý, kdo hledí na ženu chtivě, již s ní zcizoložil ve svém srdci."
      },
      {
        "verse": 29,
        "pericopeId": "mt-5-17-37",
        "text": "Pohoršuje-li tě oko tvé pravé, vylup je a odhoď od sebe; neboť prospěšnější je pro tebe, aby zahynul jeden tvůj úd, než aby celé tělo tvé bylo uvrženo do pekla."
      },
      {
        "verse": 30,
        "pericopeId": "mt-5-17-37",
        "text": "A jestliže pravá ruka tvá tě pohoršuje, utni ji a odhoď od sebe, neboť prospěšnější je pro tebe, aby zahynul jeden úd tvůj, než aby celé tělo tvé bylo uvrženo do pekla."
      },
      {
        "verse": 31,
        "pericopeId": "mt-5-17-37",
        "text": "Řečeno jest také: „Kdo by propustil manželku svou, dej jí lístek zápudný.“"
      },
      {
        "verse": 32,
        "pericopeId": "mt-5-17-37",
        "text": "Já však pravím vám, že každý, kdo propouští manželku svou, vyjma pro smilství, uvádí ji v cizoložství, a kdo by propuštěnou pojal, cizoloží."
      },
      {
        "verse": 33,
        "pericopeId": "mt-5-17-37",
        "text": "Opět jste slyšeli, že řečeno je starým: „Nebudeš křivě přísahati, ale splníš Pánu přísahy své.“"
      },
      {
        "verse": 34,
        "pericopeId": "mt-5-17-37",
        "text": "Já však pravím vám, abyste nepřisahali vůbec: ani při nebi, neboť trůn Boží je to,"
      },
      {
        "verse": 35,
        "pericopeId": "mt-5-17-37",
        "text": "ani při zemi, neboť je podnoží nohou jeho, ani při Jerusalemu, neboť je to město velikého krále,"
      },
      {
        "verse": 36,
        "pericopeId": "mt-5-17-37",
        "text": "ani při hlavě své nebudeš přísahati, neboť jediného vlasu nemůžeš učiniti bílým nebo černým."
      },
      {
        "verse": 37,
        "pericopeId": "mt-5-17-37",
        "text": "Budiž však řeč vaše: „ano, ano“; „ne, ne“; co nad to jest, ze zlého jest."
      },
      {
        "verse": 38,
        "pericopeId": "mt-5-38-48",
        "text": "Slyšeli jste, že bylo řečeno: „Oko za oko, zub za zub“."
      },
      {
        "verse": 39,
        "pericopeId": "mt-5-38-48",
        "text": "Já však pravím vám, abyste neodpírali zlému; ale udeří-li tě kdo na pravou tvář tvou, nastav mu i druhou;"
      },
      {
        "verse": 40,
        "pericopeId": "mt-5-38-48",
        "text": "a tomu, kdo se chce souditi s tebou a (tak) vzíti sukni tvou, zanechej i plášť;"
      },
      {
        "verse": 41,
        "pericopeId": "mt-5-38-48",
        "text": "a přinutí ti li tě kdo na míli jednu, jdi s ním [i jiné] dvě."
      },
      {
        "verse": 42,
        "pericopeId": "mt-5-38-48",
        "text": "Tomu, kdo tě prosí, dej, a od toho, kdosi chce vypůjčiti od tebe, se neodvracej."
      },
      {
        "verse": 43,
        "pericopeId": "mt-5-38-48",
        "text": "Slyšeli jste, že bylo řečeno: „Milovati budeš bližního svého a nenáviděti budeš nepřítele svého.“"
      },
      {
        "verse": 44,
        "pericopeId": "mt-5-38-48",
        "text": "Ale já pravím vám: Milujte nepřátele své [dobře čiňte těm, kteří vás nenávidí], a modlete se za ty, kteří vás pronásledují [a pom louvají],"
      },
      {
        "verse": 45,
        "pericopeId": "mt-5-38-48",
        "text": "abyste byli dětmi svého Otce, jenž je v nebesích, jenž slunci svému velí vycházeti na dobré i na zlé a déšť dává na spravedlivé i nespra vedlivé."
      },
      {
        "verse": 46,
        "pericopeId": "mt-5-38-48",
        "text": "Neboť milujete-li (jen) ty, kteří vás milují, jakou budete míti odplatu? Což to nečiní i celníci?"
      },
      {
        "verse": 47,
        "pericopeId": "mt-5-38-48",
        "text": "A budete-li pozdravovati toliko své bratry, co zvláštního činíte? Což to nečiní i pohané?"
      },
      {
        "verse": 48,
        "pericopeId": "mt-5-38-48",
        "text": "Buďte tedy dokonalí, jak i Otec váš nebeský jest."
      }
    ]
  },
  {
    "id": "mt-6",
    "bookId": "mt",
    "bookName": "Matouš",
    "chapter": 6,
    "title": "Kapitola 6",
    "subtitle": "Horský proslov II: Skrytá zbožnost, Otčenáš a důvěra bez úzkosti",
    "translationName": MATTHEW_TRANSLATION_NAME,
    "translationNote": MATTHEW_TRANSLATION_NOTE,
    "pericopes": [
      {
        "id": "mt-6-1-18",
        "rangeLabel": "Mt 6,1–18",
        "title": "Almužna, modlitba Otčenáš a půst v skrytosti",
        "summary": "Tři pilíře židovské zbožnosti zbavené touhy po potlesku a uprostřed nich modlitba Páně.",
        "context": "Almužna, modlitba a půst tvoří klasickou trojici dobrých skutků. Pokrytci (doslova „herci na jevišti“) chtějí potlesk lidí; učedník jedná před Otcem, který „vidí v skrytě“. V srdci kapitoly stojí Otčenáš – sedm proseb zaměřených nejprve na Boží slávu a pak na chléb, odpuštění a ochranu před zlem.",
        "catholicTradition": "Tuto pasáž čte církev na Popeleční středu při vstupu do postní doby. Otčenáš je podle Tertulliana a Katechismu (KKC 2761) „souhrnem celého evangelia“ a středem každé liturgie.",
        "lectioDivinaQuestion": "Který dobrý skutek mohu dnes udělat tak tiše, že se o něm kromě Boha nikdo nedozví?",
        "prayerImpulse": "Otče náš, jenž jsi na nebesích, nauč mě hledat Tvoji tvář v tichosti mého pokojíka.",
        "crossReferences": [
          "Iz 58,3–9",
          "Tob 12,8–9",
          "Lk 11,1–4"
        ]
      },
      {
        "id": "mt-6-19-34",
        "rangeLabel": "Mt 6,19–34",
        "title": "Poklad v nebi, jedno oko a osvobození od úzkosti",
        "summary": "Tam, kde máme poklad, tam přebývá srdce; pohled na ptactvo a lilie léčí zničující starost o zítřek.",
        "context": "Ježíš nestaví lenost proti poctivé práci, ale léčí úzkostlivost („merimna“ – starost, která rozděluje duši), jako by člověk neměl Otce. „Jedno zdravé oko“ označovalo v hebrejském prostředí štědrost a čistý úmysl, zatímco „špatné oko“ závist a lakotu.",
        "catholicTradition": "Zásada „Hledejte nejprve království Božího a spravedlnosti jeho“ se stala kompasem křesťanské svobody od peněz a úzkostného hromadění.",
        "lectioDivinaQuestion": "Jaká úzkost o budoucnost mi dnes bere pokoj přítomného dne, který jedině mám v rukou?",
        "prayerImpulse": "Nebeský Otče, víš, co dnes potřebuji; uč mě hledat nejprve Tvé království a zbytek svěřit Tobě.",
        "crossReferences": [
          "Lk 12,22–34",
          "Ž 55,23",
          "1 Petr 5,7"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "mt-6-diff-otcenas",
        "pericopeId": "mt-6-1-18",
        "verseStart": 9,
        "verseEnd": 13,
        "rangeLabel": "Mt 6,9–13",
        "questionTitle": "Proč prosíme Boha „neuvoď nás v pokušení“, když podle sv. Jakuba Bůh nikoho ke zlému nepokouší?",
        "shortHint": "Význam biblického slova peirasmos a smysl šesté prosby Otčenáše.",
        "paragraphs": [
          "Apoštol Jakub výslovně píše: „Bůh nikoho nepokouší ke zlému“ (Jak 1,13). Přesto v Otčenáši denně říkáme: „A neuvoď nás v pokušení.“ Tato zdánlivá rozpornost vyvolala v posledních letech i debaty o přesnějším překladu.",
          "Řecké slovo peirasmos má dva významy: jak svádění k hříchu, tak těžkou životní zkoušku, v níž může víra ztroskotat. Ve starozákonní i hebrejské řeči se vše, co Bůh dopouští, někdy vyjadřovalo jako jeho přímé působení, ačkoliv Bůh sám zlo nechtěl způsobit – jen mu ve své svobodě světa nezabránil. V této prosbě tedy neprosíme, aby nás Bůh přestal svádět, ale prosíme: „Nedej, abychom podlehli pokušení a upadli do zkoušky nad naše síly!“",
          "Katechismus katolické církve (KKC 2846–2849) proto spojuje šestou a sedmou prosbu („ale zbav nás od zlého“): křesťan v pokoře přiznává vlastní křehkost, neutíká do pýchy jako Petr v Getsemanech a prosí Otce o pomoc Ducha rozlišování i sílu vytrvat, když přijde hodina zkoušky."
        ],
        "keyTakeaway": "Prosba „neuvoď nás v pokušení“ vyjadřuje pokornou touhu po Boží ochraně, abychom v hodině zkoušky nepovolili a nepodlehli zlu."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "pericopeId": "mt-6-1-18",
        "text": "Mějte se na pozoru, abyste nekonali dobrých skutků svých před lidmi, chtíce býti od nich viděni; sice nebudete míti odplaty u svého Otce, jenž je v nebesích."
      },
      {
        "verse": 2,
        "pericopeId": "mt-6-1-18",
        "text": "Když tedy dáváš almužnu, netrub před sebou, jako pokrytci činí v synagogách a na ulicích, aby byli ctěni od lidí; vpravdě pravím vám, (tím již) vzali odplatu svou."
      },
      {
        "verse": 3,
        "pericopeId": "mt-6-1-18",
        "text": "Ale když ty dáváš almužnu, ať nezví tvá levice, co činí tvá pravice,"
      },
      {
        "verse": 4,
        "pericopeId": "mt-6-1-18",
        "text": "aby almužna tvá byla v skrytě, a Otec tvůj, který vidí v skrytě, odplatí tobě."
      },
      {
        "verse": 5,
        "pericopeId": "mt-6-1-18",
        "text": "A když se modlíte, nebuďte jako pokrytci, kteří si libují v synagogách a na rozích trhů stojíce se modliti, aby byli viděni od lidí. Vpravdě pravím vám: vzali odplatu svou."
      },
      {
        "verse": 6,
        "pericopeId": "mt-6-1-18",
        "text": "Když však ty se modlíš, vejdi do pokojíka svého, zavři dveře a pomodli se k Otci svému v skrytě a tvůj Otec, který vidí v skrytě, odplatí tobě."
      },
      {
        "verse": 7,
        "pericopeId": "mt-6-1-18",
        "text": "Modlíce se pak, nemluvte mnoho jako pohané; domnívajíť se, že budou vy slyšeni pro svou mnohomluvnost."
      },
      {
        "verse": 8,
        "pericopeId": "mt-6-1-18",
        "text": "Nebuďte tedy, jako jsou oni; ví zajisté Otec váš, čeho je vám potřebí, prve než ho prosíte."
      },
      {
        "verse": 9,
        "pericopeId": "mt-6-1-18",
        "text": "Takto tedy budete se modliti vy: „Otče náš, jenž jsi na nebesích, posvěť se jméno tvé."
      },
      {
        "verse": 10,
        "pericopeId": "mt-6-1-18",
        "text": "Přijď království tvé. Buď vůle tvá jako v nebi tak i na zemi."
      },
      {
        "verse": 11,
        "pericopeId": "mt-6-1-18",
        "text": "Chléb náš vezdejší dej nám dnes."
      },
      {
        "verse": 12,
        "pericopeId": "mt-6-1-18",
        "text": "A odpusť nám naše viny, jakož i my odpouštíme našim vinníkům."
      },
      {
        "verse": 13,
        "pericopeId": "mt-6-1-18",
        "text": "A neuvoď nás v pokušení, ale zbav nás od zlého ( Amen )."
      },
      {
        "verse": 14,
        "pericopeId": "mt-6-1-18",
        "text": "Neboť odpustíte-li lidem hříchy jejich, odpustí i vám Otec váš nebeský [hříchy vaše];"
      },
      {
        "verse": 15,
        "pericopeId": "mt-6-1-18",
        "text": "pakli neodpustíte lidem, ani Otec váš neodpustí vám hříchů vašich."
      },
      {
        "verse": 16,
        "pericopeId": "mt-6-1-18",
        "text": "Když pak se postíte, nebuďte jako pokrytci zasmušilí; neboť znešvařují obličej svůj, aby zjevno bylo lidem, že se postí. Vpravdě pravím vám, vzali odplatu svou."
      },
      {
        "verse": 17,
        "pericopeId": "mt-6-1-18",
        "text": "Když však ty se postíš, pomaž si hlavu a tvář si umyj,"
      },
      {
        "verse": 18,
        "pericopeId": "mt-6-1-18",
        "text": "aby nebylo zjevno lidem, že se postíš, nýbrž Otci tvému, jenž je v skrytě; a tvůj Otec, jenž vidí v skrytě, odplatí tobě."
      },
      {
        "verse": 19,
        "pericopeId": "mt-6-19-34",
        "text": "Neskládejte si pokladů na zemi, kde rez a mol kazí a kde zloději vykopávají a kradou;"
      },
      {
        "verse": 20,
        "pericopeId": "mt-6-19-34",
        "text": "ale skládejte sobě poklady v nebi, kdež ani rez ani mol nekazí, a kde zloději nevy kopávají aniž kradou."
      },
      {
        "verse": 21,
        "pericopeId": "mt-6-19-34",
        "text": "Neboť kde je tvůj poklad, tam bude i tvé srdce."
      },
      {
        "verse": 22,
        "pericopeId": "mt-6-19-34",
        "text": "Svící těla tvého jest oko tvé. Je-li oko tvé zdravé, bude světlé celé tělo tvé;"
      },
      {
        "verse": 23,
        "pericopeId": "mt-6-19-34",
        "text": "je-li však oko tvé špatné, celé tělo tvé bude tmavé. Jestliže tedy světlo, které jest v tobě, tmou je, jak veliká bude tma sama?"
      },
      {
        "verse": 24,
        "pericopeId": "mt-6-19-34",
        "text": "Nikdo nemůže dvěma pánům sloužiti; neboť buď bude jednoho nenáviděti a druhého milovati, anebo jednoho se přidrží a druhým pohrdne. Nemůžete Bohu sloužiti a mamoně."
      },
      {
        "verse": 25,
        "pericopeId": "mt-6-19-34",
        "text": "Proto pravím vám: Nepečujte úzkostlivě o svůj život, co byste jedli, ani o své tělo, čím byste je odívali. Což není život více nežli pokrm, a tělo více než oděv?"
      },
      {
        "verse": 26,
        "pericopeId": "mt-6-19-34",
        "text": "Pohleďte na ptactvo nebeské, že neseje, ani nežne, ani neshromažďuje do stodol, a váš Otec nebeský je živí. Nejste vy dražší než ono?"
      },
      {
        "verse": 27,
        "pericopeId": "mt-6-19-34",
        "text": "A kdo z vás samou starostí může při dati k délce svého věku jediný loket?"
      },
      {
        "verse": 28,
        "pericopeId": "mt-6-19-34",
        "text": "A proč pečujete úzkostlivě o svůj oděv? Pozorujte lilie polní, kterak rostou, nepracují, aniž předou;"
      },
      {
        "verse": 29,
        "pericopeId": "mt-6-19-34",
        "text": "pravím pak vám, že ani Šalomoun ve vší své nádheře nebyl tak oděn, jako jedna z nich."
      },
      {
        "verse": 30,
        "pericopeId": "mt-6-19-34",
        "text": "Jestliže tedy trávu polní, která dnes jest a zítra do peci vržena bývá, Bůh tak odívá, čím spíše vás, malověrní?"
      },
      {
        "verse": 31,
        "pericopeId": "mt-6-19-34",
        "text": "Nepečujte tedy úzkostlivě, říkajíce: Co budeme jísti, aneb co budeme píti, aneb čím se budeme odívati?"
      },
      {
        "verse": 32,
        "pericopeId": "mt-6-19-34",
        "text": "Neboť potom všem se pobaně shánějí; ví zajisté Otec váš nebeský, že toho všeho potřebujete."
      },
      {
        "verse": 33,
        "pericopeId": "mt-6-19-34",
        "text": "Hledejte tedy nejprve království Božího a spravedlnosti jeho, a toto všecko bude vám přidáno."
      },
      {
        "verse": 34,
        "pericopeId": "mt-6-19-34",
        "text": "Nepečujte proto úzkostlivě o zítřek; neboť zítřek bude pečovati sám o sebe, dosti má každý den na své lopotě."
      }
    ]
  },
  {
    "id": "mt-7",
    "bookId": "mt",
    "bookName": "Matouš",
    "chapter": 7,
    "title": "Kapitola 7",
    "subtitle": "Horský proslov III: Nesuďte, úzká brána a dům na skále",
    "translationName": MATTHEW_TRANSLATION_NAME,
    "translationNote": MATTHEW_TRANSLATION_NOTE,
    "pericopes": [
      {
        "id": "mt-7-1-12",
        "rangeLabel": "Mt 7,1–12",
        "title": "Trám v oku, vytrvalá prosba a Zlaté pravidlo",
        "summary": "Od přísného odsuzování bratří k pohledu na vlastní trám, vytrvalé modlitbě a zlatému pravidlu lásky.",
        "context": "Věta „Nesuďte, abyste nebyli souzeni“ nezakazuje rozlišovat dobro a zlo (což ostatně Ježíš vzápětí vyžaduje u „nepravých proroků“), ale zakazuje povýšené odsuzování osoby druhého člověka. Kdo vidí vlastní slabost, učí se k druhým stejné trpělivosti, jakou zakouší od Otce („Proste, hledejte, tlucte“).",
        "catholicTradition": "Zlaté pravidlo (v tomto členění textu ve verších 11–12: „Všecko tedy, co chcete, aby vám lidé činili, i vy tak čiňte jim; neboť to jest zákon i proroci“) spojuje lidskou moudrost s příkazem evangelia a tvoří základ křesťanského svědomí vůči každému člověku.",
        "lectioDivinaQuestion": "Koho jsem dnes v duchu rychle odsoudil, aniž bych se nejprve podíval na vlastní slabost?",
        "prayerImpulse": "Pane, odstraň trám pýchy z mých očí, abych viděl bližního s trpělivou laskavostí.",
        "crossReferences": [
          "Lk 6,31.37–42",
          "Lk 11,9–13",
          "Tob 4,15"
        ]
      },
      {
        "id": "mt-7-13-29",
        "rangeLabel": "Mt 7,13–29",
        "title": "Těsná brána, pravé ovoce a dům na skále",
        "summary": "Horský proslov končí rozhodnutím mezi dvěma cestami a obrazem moudrého stavitele na skále.",
        "context": "Nestačí jen znát zbožné formule nebo volat „Pane, Pane“, ale konat Otcovu vůli v lásce. Obraz přívalových dešťů v palestinských údolích (vádí) názorně ilustruje rozdíl mezi stavbou na písku a hlubokým základem na skále.",
        "catholicTradition": "Závěr Řeči na hoře připomíná církvi, že křesťanská víra se neověřuje velkými slovy ani okázalými dary, ale tichou vytrvalostí činů v bouřích všedního života.",
        "lectioDivinaQuestion": "Na čem stojí dům mého života dnes – na mínění lidí, nebo na konkrétním konání Kristova slova?",
        "prayerImpulse": "Pane Ježíši, buď mou skálou, abych nezůstal jen u slov, ale proměnil Tvé slovo v tichý čin.",
        "crossReferences": [
          "Dt 30,19",
          "Ž 1",
          "Lk 6,43–49",
          "Jak 1,22"
        ]
      }
    ],
    "difficultPassages": [
      {
        "id": "mt-7-diff-perly",
        "pericopeId": "mt-7-1-12",
        "verseStart": 1,
        "verseEnd": 6,
        "rangeLabel": "Mt 7,1–6",
        "questionTitle": "Jak skloubit „Nesuďte“ s hned následující výzvou „Nedávejte svatého psům ani perly sviním“?",
        "shortHint": "Rozdíl mezi odsuzováním osob a moudrým rozlišováním posvátných věcí.",
        "paragraphs": [
          "Na první pohled působí verše 7,1–6 rozporně: nejprve Ježíš varuje před posuzováním bratří, a o pár vět níže používá drsná přísloví o „psech“ a „sviních“, jimž nemáme házet perly. Nevyžaduje už samo rozlišení, kdo je „pes“ nebo „svině“, přísný soud?",
          "Klíčem je rozlišit dvě rozdílné věci: mravní odsuzování druhých lidí a duchovní rozlišování situací. Verše 1–5 zakazují naduté, nelítostné souzení bližního, kde si člověk hraje na neomylného soudce svědomí druhého a nevidí vlastní chyby.",
          "Šestý verš však připomíná, že křesťanská láska neznamená naivitu: v rané církvi (jak dosvědčuje už spis Didaché z 1. století) se tento verš vztahoval především na ochranu Eucharistie a nejposvátnějších tajemství víry před posměchem a zneužitím. Kdo chce mluvit o nejhlubších věcech víry, potřebuje moudrost, cit pro správnou chvíli a respekt k tomu, zda posluchač o dar vůbec stojí."
        ],
        "keyTakeaway": "Ježíš zakazuje povýšené odsuzování lidí, ale učí moudře střežit posvátné dary tam, kde by byly jen pošlapány."
      },
      {
        "id": "mt-7-diff-nikdy",
        "pericopeId": "mt-7-13-29",
        "verseStart": 21,
        "verseEnd": 23,
        "rangeLabel": "Mt 7,21–23",
        "questionTitle": "Proč Ježíš odmítá lidi, kteří v jeho jménu dokonce prorokovali a činili zázraky: „Nikdy jsem vás neznal“?",
        "shortHint": "Nebezpečí vnějších duchovních výkonů bez vnitřního obrácení a lásky.",
        "paragraphs": [
          "Varování z Mt 7,21–23 je jedním z nejvážnějších slov Horského proslovu: ti, kdo budou stát u dveří, nejsou nevěřící, nýbrž lidé, kteří volají „Pane, Pane“, prorokují a dokonce vyhánějí démony v Ježíšově jménu. Přesto uslyší drsné odmítnutí.",
          "Katolická tradice v tom vidí ochranu před iluzí, že mimořádné dary (charismata), funkce nebo veřejná zbožnost automaticky nahrazují lásku a obrácení srdce. Už sv. Pavel v 1 Kor 13,1–3 učí, že i dar proroctví a víry přenášející hory bez lásky neznamená nic.",
          "Sloveso „znáti“ v biblické hebrejštině označuje hluboký osobní vztah věrnosti a společenství. Věta „nikdy jsem vás neznal“ tedy odhaluje tragédii dvojího života: je možné používat Boží jméno pro vlastní úspěch či vliv, ale přitom nepěstovat tichou poslušnost Otcově vůli ve všední lásce k bližním."
        ],
        "keyTakeaway": "Před Bohem nerozhodují okázalé duchovní výkony ani zbožná slova, ale živý vztah s Kristem a věrná láska v konkrétních činech."
      }
    ],
    "verses": [
      {
        "verse": 1,
        "pericopeId": "mt-7-1-12",
        "text": "Nesuďte, abyste nebyli souzeni;"
      },
      {
        "verse": 2,
        "pericopeId": "mt-7-1-12",
        "text": "nebo jakým soudem soudíte, takovým budete souzeni; a jakou měrou měříte, takovou bude vám odměřeno."
      },
      {
        "verse": 3,
        "pericopeId": "mt-7-1-12",
        "text": "Proč pak vidíš třísku v oku bratra svého a trámu ve svém oku nepozoruješ?"
      },
      {
        "verse": 4,
        "pericopeId": "mt-7-1-12",
        "text": "Aneb kterak díš bratru svému: Nechejt ať vyjmu třísku z oka tvého; a hle, trám jest v oku tvém?"
      },
      {
        "verse": 5,
        "pericopeId": "mt-7-1-12",
        "text": "Pokrytče, vyjmi nejprve trám z oka svého, a potom přihlédni, abys vyvrhl třísku z oka bratra svého."
      },
      {
        "verse": 6,
        "pericopeId": "mt-7-1-12",
        "text": "Nedávejte věci svaté psům, aniž házejte perly své před svině, aby snad jich nepošlapaly a obrátíce se neroztrhaly vás."
      },
      {
        "verse": 7,
        "pericopeId": "mt-7-1-12",
        "text": "Proste, a bude vám dáno; hledejte, a naleznete; tlucte, a bude vám otevřeno."
      },
      {
        "verse": 8,
        "pericopeId": "mt-7-1-12",
        "text": "neboť každý, kdo prosí, dostává, kdo hledá, nalézá, a tomu, kdo tluče, bude otevřeno."
      },
      {
        "verse": 9,
        "pericopeId": "mt-7-1-12",
        "text": "Či je který člověk mezi vámi, jenž podá synu své mu kámen, když ho bude prositi za chléb?"
      },
      {
        "verse": 10,
        "pericopeId": "mt-7-1-12",
        "text": "aneb bude-li prositi za rybu, zdali podá mu hada?“ Jestliže tedy vy, jsouce zlí, umíte dobré dary dávati svým dětem, čím spíše Otec váš, jenž jest v nebesích, dá dobré věci těm, kteří ho prosí?"
      },
      {
        "verse": 11,
        "pericopeId": "mt-7-1-12",
        "text": "Všecko tedy, co chcete, aby vám lidé činili, i vy tak čiňte jim;"
      },
      {
        "verse": 12,
        "pericopeId": "mt-7-1-12",
        "text": "neboť to jest zákon i proroci."
      },
      {
        "verse": 13,
        "pericopeId": "mt-7-13-29",
        "text": "Vcházejte těsnou branou; neboť široká jest brána a prostranná cesta, která vede k zahynutí, a mnoho jest těch, kteří vcházejí skrze ni."
      },
      {
        "verse": 14,
        "pericopeId": "mt-7-13-29",
        "text": "Jak těsná jest brána a úzká cesta, která vede k životu, a málo je těch, kteří ji nalézají."
      },
      {
        "verse": 15,
        "pericopeId": "mt-7-13-29",
        "text": "Mějte se na pozoru před nepravým i proroky, kteří přicházejí k vám v rouše ovcím, v nitru jsou však vlci draví."
      },
      {
        "verse": 16,
        "pericopeId": "mt-7-13-29",
        "text": "Po ovoci je jich poznáte je: Což se sbírají s trní hrozny anebo s bodláčí fíky?"
      },
      {
        "verse": 17,
        "pericopeId": "mt-7-13-29",
        "text": "Tak každý strom dobrý nese ovoce dobré, špatný strom ovoce špatné přináší."
      },
      {
        "verse": 18,
        "pericopeId": "mt-7-13-29",
        "text": "Nemůže strom dobrý nésti ovoce špatné, ani strom špatný přinášeti ovoce dobré."
      },
      {
        "verse": 19,
        "pericopeId": "mt-7-13-29",
        "text": "Každý strom, který nenese ovoce dobrého, bývá vyťat a na oheň uvržen."
      },
      {
        "verse": 20,
        "pericopeId": "mt-7-13-29",
        "text": "Nuže tedy po ovoci jejich poznáte je."
      },
      {
        "verse": 21,
        "pericopeId": "mt-7-13-29",
        "text": "Ne každý, kdo mi říká „Pane, Pane“, vejde do království nebeského, nýbrž kdo či ní vůli Otce mého, jenž jest v nebesích, ten vejde do království nebeského."
      },
      {
        "verse": 22,
        "pericopeId": "mt-7-13-29",
        "text": "Mnozí mi řeknou v onen den: Pane, Pane, zdali jsme ve jménu tvém neprorokovali a ve jménu tvém nevymítali zlé duchy a ve jménu tvém nečinili mnoho zázraků?"
      },
      {
        "verse": 23,
        "pericopeId": "mt-7-13-29",
        "text": "A tehdy prohlásím jim: Nikdy jsem vás neznal; odejděte ode mne, pachatelé nepravosti."
      },
      {
        "verse": 24,
        "pericopeId": "mt-7-13-29",
        "text": "Každý tedy, kdo slyší tato má slova a koná je, bude jako muž moudrý, který postavil dům svůj na skále."
      },
      {
        "verse": 25,
        "pericopeId": "mt-7-13-29",
        "text": "I spadl příval, při šly řeky, zavály větry a obořily se na ten dům. Nespadl však, neboť byl založen na skále."
      },
      {
        "verse": 26,
        "pericopeId": "mt-7-13-29",
        "text": "A každý, kdo slyší tato má slova a nekoná jich, bude jako muž pošetilý, jenž postavil dům svůj na písku."
      },
      {
        "verse": 27,
        "pericopeId": "mt-7-13-29",
        "text": "I spadl příval, přišly řeky, zavály větry a obořily se na ten dům. I spadl a pád jeho byl veliký."
      },
      {
        "verse": 28,
        "pericopeId": "mt-7-13-29",
        "text": "A když Ježíš dokončil řeči tyto, užasly zástupy nad jeho učením,"
      },
      {
        "verse": 29,
        "pericopeId": "mt-7-13-29",
        "text": "neboť učil je jako mající moc, a ne jako jejich zákonici a fariseové."
      }
    ]
  }
];
