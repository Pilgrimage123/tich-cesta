import type { BibleChapter } from '../../types/bible';

const MARK_BOOK_TITLE = 'Evangelium podle sv. Marka';
export const MARK_TRANSLATION_NAME = 'Překlad J. L. Sýkory a J. Hejčla (1947)';
export const MARK_TRANSLATION_NOTE =
  'Klasický český katolický překlad podle latinské Vulgáty se zřetelem k řeckému textu (volné dílo). Komentáře jsou připraveny předem pro klidné offline čtení bez potřeby API.';

export const MARK_CHAPTERS_1_TO_2: BibleChapter[] = [
  {
    id: 'mk-1',
    bookId: 'mk',
    bookName: 'Marek',
    chapter: 1,
    title: 'Kapitola 1',
    subtitle: 'Kázání Jana Křtitele, křest Páně a počátek působení v Galileji',
    translationName: MARK_TRANSLATION_NAME,
    translationNote: MARK_TRANSLATION_NOTE,
    pericopes: [
      {
        id: 'mk-1-1-8',
        rangeLabel: 'Mk 1,1–8',
        title: 'Kázání Jana Křtitele na poušti',
        summary:
          'Evangelista Marek nezačíná rodokmenem ani Betlémem, ale slavnostním vyznáním víry a hlasem předchůdce na poušti.',
        context:
          'Řecké slovo „euangelion“ znamenalo v antice radostnou zprávu o vítězství či nástupu nového vládce. Marek spojuje dva starozákonní prorocké výroky (Mal 3,1 a Iz 40,3) a ukazuje, že Ježíšův příchod není náhodná událost, ale naplnění staletého očekávání Izraele. Poušť je pro Izrael místem zkoušky i nového začátku.',
        catholicTradition:
          'Církev čte tento úvod na počátku adventu a před slavností Křtu Páně. Otcové církve zdůrazňují rozdíl mezi Janovým křtem pokání (vodou, jako znamením připravenosti) a Kristovým křtem Duchem svatým, který člověka skutečně vnitřně obrozuje ve svátosti křtu.',
        lectioDivinaQuestion:
          'Která „cesta“ v mém všedním dni dnes potřebuje srovnat nebo zjednodušit, aby jí mohl vstoupit pokoj?',
        prayerImpulse:
          'Pane Ježíši, Synu Boží, připrav moje srdce na dnešní den v tichém pokání a důvěře.',
        crossReferences: ['Mal 3,1', 'Iz 40,3', 'Mt 3,1–12', 'Lk 3,1–18'],
      },
      {
        id: 'mk-1-9-13',
        rangeLabel: 'Mk 1,9–13',
        title: 'Křest a pokušení Ježíše Krista',
        summary:
          'Ježíš sestupuje do Jordánu mezi kajícníky, zjevuje se Trojice a Duch jej vede na čtyřicet dnů na poušť.',
        context:
          'Ježíš přichází z nenápadného galilejského Nazareta a staví se do řady hříšníků, ač sám hřích nemá. Roztržení nebes (doslova „rozčesnutá nebesa“) navazuje na prosbu proroka Izaiáše (Iz 63,19). Následných čtyřicet dnů na poušti připomíná čtyřicet let putování Izraele i čtyřicet dní Mojžíše a Eliáše.',
        catholicTradition:
          'V katolické teologii je křest v Jordánu prvním zjevením Nejsvětější Trojice: Otec promlouvá hlasem, Syn stojí ve vodě a Duch svatý sestupuje v podobě holubice. Ježíšovým sestoupením jsou vody posvěceny k našemu křtu. Těchto čtyřicet dnů je rovněž základem postní doby.',
        lectioDivinaQuestion:
          'Dovedu v tichu přijmout vědomí, že Otec i mně ve křtu řekl: „Ty jsi můj milovaný syn / milovaná dcera“?',
        prayerImpulse:
          'Duchu svatý, provázej mě i v dnešních zkouškách a uč mě vytrvat bez spěchu.',
        crossReferences: ['Ž 2,7', 'Iz 42,1', 'Iz 63,19', 'Mt 3,13–4,11'],
      },
      {
        id: 'mk-1-14-20',
        rangeLabel: 'Mk 1,14–20',
        title: 'Počátek kázání v Galileji a povolání čtyř učedníků',
        summary:
          'První Ježíšova slova o blízkosti Božího království a okamžitá odpověď rybářů u Galilejského jezera.',
        context:
          'Po uvěznění Jana Křtitele začíná Ježíš působit v Galileji – v kraji prostých lidí a křižovatek národů. Výzva „čiňte pokání“ (řecky metanoia) neznamená jen lítost, ale obrácení celého směru myšlení. Šimon, Ondřej, Jakub a Jan byli pracovití řemeslníci; jejich otec Zebedeus měl dokonce najaté pomocníky.',
        catholicTradition:
          'Sv. Marek opakuje slovo „hned“ – povolání není dlouhým vyjednáváním, ale odpovědí důvěry na osobní pohled Krista. Církev v tomto úryvku vidí základ každého povolání: nejen kněžského či řeholního, ale i každodenního křesťanského života uprostřed rodiny a práce.',
        lectioDivinaQuestion:
          'Co je dnes mou „sítí“, kterou potřebuji na chvíli odložit, abych zaslechl Ježíšovo pozvání?',
        prayerImpulse:
          'Pane, dej mi ochotné srdce, abych za Tebou dokázal vykročit hned v drobných rozhodnutích dneška.',
        crossReferences: ['Mt 4,12–22', 'Lk 5,1–11', 'Jan 1,35–42'],
      },
      {
        id: 'mk-1-21-34',
        rangeLabel: 'Mk 1,21–34',
        title: 'Den v Kafarnau: učení s mocí a uzdravení',
        summary:
          'Jedna sobota v Kafarnau: od synagogy přes dům Šimonovy tchyně až po večerní zástupy u dveří.',
        context:
          'Kafarnaum bylo rybářské město u severního břehu jezera a stalo se Ježíšovou základnou. Zákoníci vykládali Písmo odvoláváním se na autority předků; Ježíš učí vlastní božskou autoritou. Nečistý duch v synagoze je přemožen jediným slovem, načež v domě Petra Ježíš tiše bere za ruku jeho nemocnou tchyni – a ona ihned slouží.',
        catholicTradition:
          'Detail o Šimonově tchyni ukazuje, jak uzdravení v křesťanském životě ústí ve službu lásky. Večer po západu slunce (kdy končí sobotní klid) přinášejí lidé své nemocné: Kristus neodmítá ani ty, kdo přicházejí až na sklonku dne, ale ztišuje zlé duchy, protože ještě nenastal čas kříže, kdy se plně pochopí jeho synovství.',
        lectioDivinaQuestion:
          'Kde dnes potřebuji Kristův dotek ruky, aby mě pozdvihl k tiché službě druhým?',
        prayerImpulse:
          'Pane Ježíši, vezmi mě za ruku, utiš můj neklid a proměň mou únavu v ochotu sloužit.',
        crossReferences: ['Lk 4,31–41', 'Mt 8,14–17'],
      },
      {
        id: 'mk-1-35-45',
        rangeLabel: 'Mk 1,35–45',
        title: 'Modlitba v samotě a očištění malomocného',
        summary:
          'Před úsvitem Ježíš odchází na osamělé místo k modlitbě a pak se nebojí dotknout vyloučeného malomocného.',
        context:
          'Po vyčerpávajícím večeru vstává Ježíš ještě za tmy, aby mluvil s Otcem – modlitba je pramenem jeho poslání, nikoli útěkem od lidí. Malomocný porušuje zákon o odstupu a padá na kolena; dotknout se jej znamenalo rituální nečistotu, ale Ježíšova svatost je silnější než nákaza.',
        catholicTradition:
          'Církevní otcové v malomocném vidí obraz hříchem zraněného člověka a v Ježíšově „Chci, buď čist“ obraz milosrdného rozhřešení. Zároveň Ježíš respektuje starozákonní řád a posílá uzdraveného ke knězi, aby se mohl vrátit do společenství.',
        lectioDivinaQuestion:
          'Jaký čas si dnes vědomě chráním pro tichou ranní nebo večerní modlitbu dříve, než mě „všichni začnou hledat“?',
        prayerImpulse:
          'Pane, jestli chceš, můžeš mě očistit od všeho, co mě odděluje od Tebe i od bližních.',
        crossReferences: ['Lv 14,1–32', 'Mt 8,2–4', 'Lk 5,12–16'],
      },
    ],
    difficultPassages: [
      {
        id: 'mk-1-diff-isaias',
        pericopeId: 'mk-1-1-8',
        verseStart: 1,
        verseEnd: 3,
        rangeLabel: 'Mk 1,1–3',
        questionTitle:
          'Proč Marek uvádí jen proroka Isaiáše, když cituje také Malachiáše?',
        shortHint:
          'Spojení více starozákonních textů pod jménem hlavního proroka.',
        paragraphs: [
          'Pozorného čtenáře překvapí, že Marek v 1. verši napíše „jak je psáno u proroka Isaiáše“, ale hned následující 2. verš („Aj, já posílám posla svého…“) pochází z knihy proroka Malachiáše (Mal 3,1) a z knihy Exodus (Ex 23,20). Teprve 3. verš („Hlas volajícího na poušti…“) je doslovně z Izaiáše (Iz 40,3).',
          'Nejde o omyl ani o nedbalost evangelisty, nýbrž o běžnou židovskou a rabínskou praxi té doby: když se dva či tři příbuzné texty spojily do jediné mozaiky, uvádělo se jméno nejvýznamnějšího proroka – a Izaiáš byl v Izraeli považován za vrcholného proroka mesiášské naděje. Proto také některé pozdější rukopisy (a z nich vycházející starší Bible kralická) text „uhladily“ obecnějším výrazem „v Prorocích“, zatímco nejstarší rukopisy i Sýkorův překlad zachovávají původní Markovo znění.',
          'Katolická exegeze v tomto spojení vidí hluboký teologický záměr: Marek už od první věty ukazuje, že celý Starý zákon – Zákon (Exodus), velcí proroci (Izaiáš) i poslední z proroků (Malachiáš) – společně míří k jedinému cíli, kterým je příchod Ježíše Krista.',
        ],
        keyTakeaway:
          'Uvedení samotného Isaiáše odpovídá starověkému zvyku jmenovat nejvýznamnějšího proroka a podtrhuje jednotu celého Starého zákona směřujícího ke Kristu.',
      },
      {
        id: 'mk-1-diff-krest',
        pericopeId: 'mk-1-9-13',
        verseStart: 9,
        verseEnd: 11,
        rangeLabel: 'Mk 1,9–11',
        questionTitle:
          'Proč se bezhříšný Ježíš nechal pokřtít Janovým křtem pokání?',
        shortHint:
          'Solidarita s hříšníky, nikoli vyznání vlastní viny.',
        paragraphs: [
          'O pár veršů dříve Marek jasně říká, že Jan hlásal „křest pokání na odpuštění hříchů“ a lidé u Jordánu vyznávali své hříchy. Přirozeně proto vzniká otázka: proč do téže řeky vstupuje Ježíš, o němž víra církve vyznává, že byl bez jakéhokoli hříchu?',
          'Už církevní otcové (např. sv. Ignác Antiochijský, sv. Řehoř Naziánský či sv. Tomáš Akvinský) odpovídají, že Ježíš nevstupuje do Jordánu proto, aby byl sám očištěn, ale aby svou přítomností posvětil vody a veřejně přijal solidaritu s hříšným lidstvem. Jako „Boží služebník“ z proroctví Izaiáše se dobrovolně řadí na místo hříšníků, jejichž tíhu vezme na sebe na kříži.',
          'Zároveň jde o slavnostní „uvedení do úřadu“: Otcův hlas „Ty jsi Syn můj milý, v tobě se mi zalíbilo“ spojuje dva starozákonní texty – korunovační žalm krále (Ž 2,7) a píseň o trpícím Služebníkovi (Iz 42,1). Hned na počátku tak evangelium ukazuje, že Ježíš je Král, který kraluje skrze pokoru a oběť.',
        ],
        keyTakeaway:
          'Ježíš nepřijímá křest z potřeby odpuštění, ale z lásky: sestupuje až na úroveň člověka, posvěcuje vody pro náš křest a odhaluje tajemství Nejsvětější Trojice.',
      },
      {
        id: 'mk-1-diff-poust',
        pericopeId: 'mk-1-9-13',
        verseStart: 12,
        verseEnd: 13,
        rangeLabel: 'Mk 1,12–13',
        questionTitle:
          'Co znamená, že Duch „vypudil“ Ježíše na poušť a že „žil se zvěří“?',
        shortHint:
          'Tvrdší formulace staršího překladu a skrytý obraz obnoveného ráje.',
        paragraphs: [
          'V Sýkorově překladu zní 12. verš překvapivě ostře: „A hned vypudil ho Duch na poušť.“ Řecké sloveso ekballó skutečně znamená „vyhnat“ či „prudce vyslat“ (Marek totéž slovo používá při vyhánění zlých duchů). Neznamená to ale, že by Ježíš jednal proti své vůli nebo v napětí s Duchem svatým – spíše vystihuje neodkladnost a sílu poslání: hned po slavnostním křtu nečeká potlesk, ale tichý duchovní zápas.',
          'Zvláštní je také krátká poznámka „žil se zvěří, ale andělé mu přisluhovali“, kterou má jedině Marek. Starověký čtenář v ní slyšel dvojí tón: jednak reálné nebezpečí judské pouště, jednak hluboký biblický obraz nového Adama. První Adam byl pokoušen v ráji a padl, čímž se narušil soulad stvoření; Ježíš jako nový Adam obstojí v nehostinné poušti, žije v pokoji s divokou zvěří (srov. Iz 11,6–9) a otevírá cestu k obnovenému ráji.',
        ],
        keyTakeaway:
          'Sloveso „vypudil“ vyjadřuje naléhavost poslání Ducha a pokojné soužití se zvěří ukazuje Krista jako nového Adama, který vítězí tam, kde člověk padl.',
      },
      {
        id: 'mk-1-diff-povolani',
        pericopeId: 'mk-1-14-20',
        verseStart: 16,
        verseEnd: 20,
        rangeLabel: 'Mk 1,16–20',
        questionTitle:
          'Nebylo nezodpovědné, že učedníci „hned“ opustili sítě i otce Zebedea?',
        shortHint:
          'Marek zkracuje časový průběh a dbá na realistický detail o námezdnících.',
        paragraphs: [
          'Při prvním čtení může povolání prvních čtyř učedníků působit až nepochopitelně náhle: kolem jde neznámý muž, řekne dvě slova a rybáři nechají vše ležet, včetně vlastního otce na lodi.',
          'Když však srovnáme Markovo evangelium s evangeliem sv. Jana (Jan 1,35–42), vidíme, že Ondřej, Šimon i Jan už Ježíše znali z působení u Jana Křtitele u Jordánu – nešli tedy za úplně cizím člověkem. Marek vyprávění vědomě zhušťuje a opakuje své oblíbené slovo „hned“, aby vynikla jedinečná přitažlivost a autorita Kristova slova.',
          'Za povšimnutí stojí i nenápadná věta ve 20. verši: „zanechali otce svého Zebedea na lodi s námezdníky“. Evangelista tím jemně potvrzuje, že Jakub a Jan nenechali stárnoucího otce bez obživy a bez pomoci – rodinné hospodářství dál běželo s najatými pomocníky.',
        ],
        keyTakeaway:
          'Učedníci Ježíše už dříve potkali a otec Zebedeus nezůstal opuštěn bez pomoci; stručnost vyprávění zdůrazňuje rozhodnost odpovědi na Boží volání.',
      },
      {
        id: 'mk-1-diff-tajemstvi',
        pericopeId: 'mk-1-21-34',
        verseStart: 24,
        verseEnd: 34,
        verseRanges: [
          { start: 24, end: 25 },
          { start: 34, end: 34 },
        ],
        rangeLabel: 'Mk 1,24–25 a 1,34',
        questionTitle:
          'Proč Ježíš zakazuje zlým duchům mluvit o tom, kdo skutečně je?',
        shortHint:
          'Takzvané „mesiášské tajemství“ – proč je pravda o Kristu neúplná bez kříže.',
        paragraphs: [
          'V Markově evangeliu se opakovaně setkáváme s překvapivým rysem: nečistí duchové poznávají Ježíše jako „Světce Božího“, ale Ježíš je okamžitě umlčuje a „nedopouštěl jim mluviti, poněvadž ho znali“. Biblisté tento motiv nazývají mesiášské tajemství.',
          'Důvody jsou tři. Zaprvé, zlí duchové ve starověkém pojetí vyslovovali jméno protivníka jako pokus získat nad ním moc – Ježíš svým „Umlkni!“ ukazuje svrchovanou převahu. Zadruhé, Kristus nepřijímá svědectví ze strany zla; evangelium mají hlásat svobodní lidé, nikoli démoni.',
          'Nejdůležitější je však třetí důvod: většina tehdejších zástupů si pod Mesiášem představovala politického a vojenského osvoboditele od Římanů. Kdyby se pověst o Mesiáši rozhořela předčasně jen na základě zázraků, lidé by Ježíše nepochopili. Teprve pod křížem (Mk 15,39), kdy setník vyzná „Vpravdě tento člověk byl Syn Boží“, se ukáže pravá tvář Ježíšova mesiášství.',
        ],
        keyTakeaway:
          'Ježíš odmítá senzaci i politické představy o Mesiáši – kdo skutečně je, lze pravdivě pochopit až ve světle kříže a darující se lásky.',
      },
      {
        id: 'mk-1-diff-malomocny',
        pericopeId: 'mk-1-35-45',
        verseStart: 43,
        verseEnd: 45,
        rangeLabel: 'Mk 1,43–45',
        questionTitle:
          'Proč Ježíš uzdravenému malomocnému „pohrozil a odbyl ho hned“?',
        shortHint:
          'Přísný tón ve starším překladu a skutečný důvod zákazu o uzdravení mluvit.',
        paragraphs: [
          'Hned poté, co se Ježíš nad malomocným s hlubokým soucitem slitoval a dotkl se ho, následuje v Sýkorově překladu šokující obrat: „I pohroziv mu, odbyl ho hned.“ Čtenář se právem ptá, proč by Ježíš náhle jednal hrubě s člověkem, kterého právě uzdravil.',
          'Řecké sloveso embrimaomai označuje hluboké vnitřní pohnutí až rozrušení a velmi důrazné, naléhavé napomenutí (stejné slovo stojí u Ježíšova pohnutí u Lazarova hrobu v Jan 11,33). Nejde o chladnou nevlídnost, ale o naléhavost: Ježíš vidí, co se stane, když muž neposlechne – a 45. verš to hned potvrzuje. Zvěst o zázraku se rozkřikla tak bouřlivě, že Ježíš už nemohl veřejně vstupovat do měst a hlásat Boží království.',
          'Ježíšův příkaz „ukaž se knězi“ měl přitom velmi praktický smysl: podle knihy Leviticus (Lv 14) mohl jedině kněz úředně potvrdit uzdravení z kožní nemoci, aby se muž směl vrátit do rodiny, vesnice a synagogy. Ježíš tedy chrání jak své poslání učitele, tak plný návrat uzdraveného do lidského společenství.',
        ],
        keyTakeaway:
          'Přísné varování vyjadřuje Ježíšovo hluboké pohnutí a snahu zabránit tomu, aby senzace ze zázraků přehlušila samotné evangelium.',
      },
    ],
    verses: [
      {
        verse: 1,
        pericopeId: 'mk-1-1-8',
        text: 'Počátek evangelia Ježíše Krista, Syna Božího, byl podle toho, jak je psáno u proroka Isaiáše:',
        footnote:
          'Sýkorova poznámka: Tímto slavnostním nadpisem označuje evangelista hlavní předmět svého spisu – radostnou zvěst o Ježíši Kristu jako pravém Synu Božím.',
      },
      {
        verse: 2,
        pericopeId: 'mk-1-1-8',
        text: '„Aj, já posílám posla svého před tváří tvou, který připraví cestu tvou před tebou.“',
        footnote: 'Starozákonní odkaz na proroka Malachiáše 3,1.',
      },
      {
        verse: 3,
        pericopeId: 'mk-1-1-8',
        text: '„Hlas volajícího na poušti: ‚Připravte cestu Páně, rovné čiňte stezky jeho!‘“',
        footnote: 'Proroctví Izaiáše 40,3 o přípravě cesty přicházejícímu Hospodinu.',
      },
      {
        verse: 4,
        pericopeId: 'mk-1-1-8',
        text: 'Jan vystoupil na poušti, křtil a hlásal křest pokání na odpuštění hříchů.',
      },
      {
        verse: 5,
        pericopeId: 'mk-1-1-8',
        text: 'I vycházela k němu veškerá krajina Judská a všichni Jerusalemští a byli od něho křtěni v řece Jordáně, vyznávajíce své hříchy.',
        footnote:
          'Sýkorova poznámka: „Veškerá krajina… všichni Jerusalemští“ je biblický způsob řeči vyjadřující veliké množství lidí ze všech vrstev.',
      },
      {
        verse: 6,
        pericopeId: 'mk-1-1-8',
        text: 'Jan byl oděn v roucho ze srsti velbloudí a měl pás kožený kolem beder svých a jedl kobylky a lesní med. Kázal:',
      },
      {
        verse: 7,
        pericopeId: 'mk-1-1-8',
        text: '„Přichází za mnou silnější, nežli jsem já, jemuž nejsem hoden, abych shýbna se rozvázal řeménky u obuvi jeho.',
      },
      {
        verse: 8,
        pericopeId: 'mk-1-1-8',
        text: 'Já jsem vás křtil vodou, on však bude vás křtíti Duchem svatým.“',
      },
      {
        verse: 9,
        pericopeId: 'mk-1-9-13',
        text: 'V oněch dnech přišel Ježíš z Nazareta galilejského a byl pokřtěn od Jana v Jordáně.',
      },
      {
        verse: 10,
        pericopeId: 'mk-1-9-13',
        text: 'Hned jak vystupoval z vody, uzřel nebesa otevřená a Ducha jako holubici sestupovati na sebe.',
      },
      {
        verse: 11,
        pericopeId: 'mk-1-9-13',
        text: 'A s nebe zazněl hlas: „Ty jsi Syn můj milý, v tobě se mi zalíbilo.“',
      },
      {
        verse: 12,
        pericopeId: 'mk-1-9-13',
        text: 'A hned vypudil ho Duch na poušť.',
      },
      {
        verse: 13,
        pericopeId: 'mk-1-9-13',
        text: 'I pobyl na poušti čtyřicet dní a čtyřicet nocí a byl pokoušen od ďábla; žil se zvěří, ale andělé mu přisluhovali.',
      },
      {
        verse: 14,
        pericopeId: 'mk-1-14-20',
        text: 'Když pak byl Jan uvězněn, Ježíš přišel do Galileje a hlásal evangelium o království Božím.',
        footnote:
          'Sýkorova poznámka: Od verše 1,14 líčí sv. Marek z galilejské činnosti děje, jimiž Ježíš ukazuje, že je Synem Božím.',
      },
      {
        verse: 15,
        pericopeId: 'mk-1-14-20',
        text: 'Říkal: „Čas se naplnil a království Boží se přiblížilo; čiňte pokání a věřte v evangelium.“',
      },
      {
        verse: 16,
        pericopeId: 'mk-1-14-20',
        text: 'A jda podle jezera Galilejského, uzřel Šimona a bratra jeho Ondřeje, ani pouštějí sítě do jezera; neboť byli rybáři.',
      },
      {
        verse: 17,
        pericopeId: 'mk-1-14-20',
        text: 'I řekl jim Ježíš: „Pojďte za mnou, a učiním vás rybáři lidí.“',
      },
      {
        verse: 18,
        pericopeId: 'mk-1-14-20',
        text: 'A oni hned zanechali sítě a šli za ním.',
      },
      {
        verse: 19,
        pericopeId: 'mk-1-14-20',
        text: 'Vzdáliv se odtud maličko, spatřil Jakuba, syna Zebedeova, a jeho bratra Jana, kterak také na lodi opravují sítě.',
      },
      {
        verse: 20,
        pericopeId: 'mk-1-14-20',
        text: 'A hned je povolal; oni pak zanechali otce svého Zebedea na lodi s námezdníky a odešli za ním.',
      },
      {
        verse: 21,
        pericopeId: 'mk-1-21-34',
        text: 'I vešli do Kafarnaa; a hned v sobotu vešed do synagogy učil.',
      },
      {
        verse: 22,
        pericopeId: 'mk-1-21-34',
        text: 'I žasli nad učením jeho; neboť učil je jako ten, který má moc, a ne jako zákoníci.',
      },
      {
        verse: 23,
        pericopeId: 'mk-1-21-34',
        text: 'Byl pak v synagoze jejich člověk, posedlý nečistým duchem; ten zvolal:',
      },
      {
        verse: 24,
        pericopeId: 'mk-1-21-34',
        text: '„Co tobě do nás, Ježíši Nazaretský? Přišel jsi nás zahubit? Vím, kdo jsi: Světec Boží.“',
      },
      {
        verse: 25,
        pericopeId: 'mk-1-21-34',
        text: 'I přikázal mu Ježíš: „Umlkni a vyjdi z člověka.“',
      },
      {
        verse: 26,
        pericopeId: 'mk-1-21-34',
        text: 'A duch nečistý zalomcovav jím a vykřiknuv silným hlasem, vyšel z něho.',
      },
      {
        verse: 27,
        pericopeId: 'mk-1-21-34',
        text: 'I podivili se všichni, takže se tázali mezi sebou: „Co je to? Jaké je to nové učení? Neboť s mocí rozkazuje i duchům nečistým a poslouchají ho.“',
      },
      {
        verse: 28,
        pericopeId: 'mk-1-21-34',
        text: 'I rozešla se pověst o něm hned po vší krajině Galilejské.',
      },
      {
        verse: 29,
        pericopeId: 'mk-1-21-34',
        text: 'Hned, jak vyšli ze synagogy, přišli do domu Šimonova a Ondřejova s Jakubem a Janem.',
      },
      {
        verse: 30,
        pericopeId: 'mk-1-21-34',
        text: 'Tchyně Šimonova ležela majíc zimnici; hned mu o ní pověděli.',
      },
      {
        verse: 31,
        pericopeId: 'mk-1-21-34',
        text: 'I přistoupil a pozdvihl ji, ujav ji za ruku, a hned přestala jí zimnice. I posluhovala jim.',
      },
      {
        verse: 32,
        pericopeId: 'mk-1-21-34',
        text: 'Když pak nastal večer a slunce zapadlo, přiváděli k němu všecky chorobné a posedlé,',
      },
      {
        verse: 33,
        pericopeId: 'mk-1-21-34',
        text: 'a celé město shromáždilo se u dveří.',
      },
      {
        verse: 34,
        pericopeId: 'mk-1-21-34',
        text: 'I uzdravil mnoho těch, kteří byli trápeni rozličnými nemocemi, a vymítl mnoho duchů zlých, ale nedopouštěl jim mluviti, poněvadž ho znali.',
      },
      {
        verse: 35,
        pericopeId: 'mk-1-35-45',
        text: 'Ráno, když byla ještě plná noc, vstav vyšel a odešed na místo osamělé, modlil se tam.',
      },
      {
        verse: 36,
        pericopeId: 'mk-1-35-45',
        text: 'I pospíšil za ním Petr a ti, kteří byli s ním.',
      },
      {
        verse: 37,
        pericopeId: 'mk-1-35-45',
        text: 'Když ho nalezli, řekli mu: „Všichni tě hledají.“',
      },
      {
        verse: 38,
        pericopeId: 'mk-1-35-45',
        text: 'I řekl jim: „Pojďme do okolních městeček, abych kázal i tam, neboť k tomu jsem přišel.“',
      },
      {
        verse: 39,
        pericopeId: 'mk-1-35-45',
        text: 'A kázal v synagogách jejich po celé Galileji a vymítal zlé duchy.',
      },
      {
        verse: 40,
        pericopeId: 'mk-1-35-45',
        text: 'I přišel k němu malomocný a na kolenou ho prosil: „Chceš-li, můžeš mě očistit.“',
      },
      {
        verse: 41,
        pericopeId: 'mk-1-35-45',
        text: 'Ježíš slitovav se nad ním, vztáhl ruku, dotkl se ho a řekl mu: „Chci, buď čist.“',
      },
      {
        verse: 42,
        pericopeId: 'mk-1-35-45',
        text: 'Když to pověděl, hned od něho malomocenství odešlo a byl očištěn.',
      },
      {
        verse: 43,
        pericopeId: 'mk-1-35-45',
        text: 'I pohroziv mu, odbyl ho hned',
      },
      {
        verse: 44,
        pericopeId: 'mk-1-35-45',
        text: 'a řekl mu: „Viz, ať nikomu nic nepovíš; ale jdi, ukaž se knězi a na svědectví jim obětuj za své očištění, co přikázal Mojžíš.“',
      },
      {
        verse: 45,
        pericopeId: 'mk-1-35-45',
        text: 'On však vyšed počal horlivě vypravovati a rozhlašovati věc tu, takže Ježíš nemohl již zjevně vjíti do města, nýbrž zůstal venku na místech osamělých; ale přicházeli k němu odevšad.',
      },
    ],
  },
  {
    id: 'mk-2',
    bookId: 'mk',
    bookName: 'Marek',
    chapter: 2,
    title: 'Kapitola 2',
    subtitle: 'Uzdravení ochrnulého, povolání Leviho a spory o půst a sobotu',
    translationName: MARK_TRANSLATION_NAME,
    translationNote: MARK_TRANSLATION_NOTE,
    pericopes: [
      {
        id: 'mk-2-1-12',
        rangeLabel: 'Mk 2,1–12',
        title: 'Uzdravení člověka ochrnulého',
        summary:
          'Čtyři muži snášejí nemocného střechou a Ježíš nejprve uzdravuje srdce slovem odpuštění.',
        context:
          'Galilejské domy měly plochou střechu z větví a hlíny přístupnou po venkovních schodech. Když se nemocný nemohl pro tlačenici dostat dovnitř, čtyři přátelé rozebrali část krytiny. Ježíš ale překvapí všechny: dříve než uzdraví tělo, osloví nemocného „Synu“ a odpustí mu hříchy – což podle zákoníků náleží jedině Bohu.',
        catholicTradition:
          'Katolická tradice v této scéně čte hlubokou pravdu o přímluvě a svátosti smíření: Ježíš vidí „víru jejich“ (víru přátel, nejen samotného nemocného) a dává své uzdravující slovo skrze viditelné znamení. Titul „Syn člověka“ odkazuje na Daniela 7,13 a spojuje v Ježíši pokoru i božskou moc na zemi.',
        lectioDivinaQuestion:
          'Koho mohu dnes ve své modlitbě „přinést před Ježíše“ jako ti čtyři přátelé, když sám nemá dost sil?',
        prayerImpulse:
          'Pane, děkuji za dar odpuštění, který uzdravuje až ke kořeni našeho srdce.',
        crossReferences: ['Dan 7,13–14', 'Mt 9,1–8', 'Lk 5,17–26'],
      },
      {
        id: 'mk-2-13-17',
        rangeLabel: 'Mk 2,13–17',
        title: 'Povolání celníka Leviho a hostina s hříšníky',
        summary:
          'Ježíš povolává opovrhovaného výběrčího daní a sedá ke stolu s těmi, kterých se zbožní stranili.',
        context:
          'Celníci v Galileji vybírali poplatky pro Heroda Antipu a římskou správu; byli považováni za kolaboranty a nečisté. Levi (Matouš) sedí přímo u celnice – u práce, kterou nelze snadno opustit na půl cesty. Přesto vstává a připravuje pro Ježíše a ostatní celníky hostinu.',
        catholicTradition:
          'Slovo „Nepřišel jsem volat spravedlivé, nýbrž hříšníky“ patří k jádru evangelia. Sv. Beda Ctihodný i papež František (jehož biskupské heslo „Miserando atque eligendo“ pochází z komentáře k tomuto povolání) připomínají, že církev není sborem dokonalých, ale společenstvím uzdravovaných u jednoho stolu s Kristem.',
        lectioDivinaQuestion:
          'V čem se někdy stavím do role „zdravého“, který přehlíží druhé, místo abych s pokorou přijal Krista jako lékaře?',
        prayerImpulse:
          'Ježíši, lékaři duší, nevylučuj nikoho z mého srdce tak, jak nevylučuješ nikoho od svého stolu.',
        crossReferences: ['Oz 6,6', 'Mt 9,9–13', 'Lk 5,27–32'],
      },
      {
        id: 'mk-2-18-22',
        rangeLabel: 'Mk 2,18–22',
        title: 'Otázka půstu a podobenství o novém víně',
        summary:
          'Když je ženich přítomen, je čas radosti; evangelium není jen záplata na starý zvyk.',
        context:
          'Zbožní fariseové a Janovi učedníci se postili pravidelně dvakrát týdně jako znamení pokání a touhy po Mesiáši. Ježíš používá obraz svatby – biblický symbol smlouvy Boha s jeho lidem – a dvou každodenních úkonů: látání starého pláště a kvašení mladého vína v pružných kožených měších.',
        catholicTradition:
          'Církevní praxe půstu se rodí přímo z této Ježíšovy věty: postní doba a pátky připomínají dny, kdy „ženich byl odňat“, zatímco neděle a doba velikonoční jsou dny svatební radosti ze vzkříšeného Pána. Nové víno Ducha svatého vyžaduje proměněné, pružné srdce, ne pouhou vnější nálepku.',
        lectioDivinaQuestion:
          'Kde v mém životě se snažím „přišít“ zbožný zvyk jen jako záplatu, místo abych dovolil novému vínu proměnit celý svůj postoj?',
        prayerImpulse:
          'Pane, obnov ve mně pružnost srdce, ať umím prožívat jak pokání, tak vděčnou radost z Tvé blízkosti.',
        crossReferences: ['Iz 62,5', 'Mt 9,14–17', 'Lk 5,33–39'],
      },
      {
        id: 'mk-2-23-28',
        rangeLabel: 'Mk 2,23–28',
        title: 'Trhání klasů v sobotu: řád slouží člověku',
        summary:
          'Ježíš brání hladové učedníky příkladem krále Davida a odhaluje pravý smysl dne odpočinku.',
        context:
          'Podle Mojžíšova zákona (Dt 23,26) směl pocestný rukou utrhnout klasy na okraji pole, aby utišil hlad; rabínská tradice však trhání v sobotu považovala za zakázanou „žeň“. Ježíš cituje 1 Sam 21,2–7, kdy kněz Achimelech (v textu označený v souvislosti se slavným Abiatarem) dal Davidovi a jeho hladovým druhům posvěcené chleby.',
        catholicTradition:
          'Věta „Sobota jest pro člověka, a nikoli člověk pro sobotu“ je základním principem křesťanské morálky: Boží přikázání a nedělní odpočinek nejsou břemenem ani úřednickou pastí, ale darem, který chrání důstojnost a svobodu člověka. Kristus jako Pán soboty naplňuje odpočinek v neděli svého vzkříšení.',
        lectioDivinaQuestion:
          'Vnímám neděli a čas modlitby jako dar pro svůj odpočinek, nebo spíš jako další povinnost na seznamu?',
        prayerImpulse:
          'Pane, učíš mě svobodě lásky; pomoz mi nedělat z dobrých pravidel chladnou přísnost.',
        crossReferences: ['1 Sam 21,2–7', 'Dt 23,26', 'Mt 12,1–8', 'Lk 6,1–5'],
      },
    ],
    difficultPassages: [
      {
        id: 'mk-2-diff-rouhani',
        pericopeId: 'mk-2-1-12',
        verseStart: 5,
        verseEnd: 10,
        rangeLabel: 'Mk 2,5–10',
        questionTitle:
          'Proč zákoníci mluví o rouhání a co přesně znamená „Syn člověka“?',
        shortHint:
          'Teologický střet o božskou moc odpouštět hříchy.',
        paragraphs: [
          'Když Ježíš řekne ochrnulému „Synu, odpouštějí se tobě hříchy tvé“, zákoníci v duchu namítají, že se rouhá. Jejich teologická výchozí zásada byla přitom zcela správná: hřích je v konečném důsledku uražením Boha, a proto jej vlastní mocí může odpustit jedině Bůh (srov. Iz 43,25). Ani starozákonní proroci nikdy neodpouštěli hříchy vlastním jménem – jen oznamovali Boží odpuštění.',
          'Ježíš jim jejich zásadu nevyvrací. Místo toho jim klade odzbrojující otázku: říci „odpouštějí se ti hříchy“ se zvenčí nedá ověřit, kdežto říci ochrnulému „vstaň a choď“ se ověří okamžitě. Viditelné uzdravení těla se tak stává důkazem neviditelné moci uzdravit duši – a tichým zjevením Ježíšova božství.',
          'Výraz „Syn člověka“ v 10. verši neznamená jen „obyčejný člověk“. Je to Ježíšovo nejčastější sebeoznačení odkazující na tajemnou nebeskou postavu z knihy proroka Daniela (Dan 7,13–14), které Bůh předává věčnou moc a království. Katolická církev v tomto místě vidí také základ svátosti smíření, když vzkříšený Kristus tuto moc „na zemi“ předává apoštolům (Jan 20,23).',
        ],
        keyTakeaway:
          'Zákoníci správně věděli, že hříchy odpouští jen Bůh – Ježíš uzdravením prokazuje, že právě tato Boží moc v něm jedná na zemi.',
      },
      {
        id: 'mk-2-diff-spravedlivi',
        pericopeId: 'mk-2-13-17',
        verseStart: 16,
        verseEnd: 17,
        rangeLabel: 'Mk 2,16–17',
        questionTitle:
          'Znamená Ježíšova věta, že existují „spravedliví“, kteří ho nepotřebují?',
        shortHint:
          'Jemná biblická ironie a podmínka každého duchovního uzdravení.',
        paragraphs: [
          'Výrok „Nepotřebují zdraví lékaře, nýbrž chorobní; nepřišelť jsem volat spravedlivé, nýbrž hříšníky“ by mohl při doslovném čtení vzbudit dojem, že fariseové byli bezhříšní a Ježíše opravdu nepotřebovali.',
          'Ve skutečnosti Ježíš používá laskavou, ale pronikavou ironii: navazuje na představu, kterou o sobě měli sami jeho kritici. V celém Písmu platí, že každý člověk potřebuje Boží milosrdenství (srov. Řím 3,23). Kdo však sám sebe pokládá za „zdravého“ a mravně soběstačného, ten k lékaři nepřijde, a zůstává uzavřený před milostí.',
          'V katolické duchovní tradici je tato věta velkou útěchou: přiznat si vlastní slabost a nedokonalost není překážkou pro blízkost s Kristem, ale právě tím místem, kde nás Ježíš může pozvat ke svému stolu.',
        ],
        keyTakeaway:
          'Ježíš neříká, že někdo spásu nepotřebuje, ale že k lékaři dokáže přijít jen ten, kdo v pokoře pozná svou potřebu uzdravení.',
      },
      {
        id: 'mk-2-diff-mechy',
        pericopeId: 'mk-2-18-22',
        verseStart: 19,
        verseEnd: 22,
        rangeLabel: 'Mk 2,19–22',
        questionTitle:
          'Ruší Ježíš půst a odsuzuje Starý zákon jako „staré měchy“?',
        shortHint:
          'Jak správně číst podobenství o novém víně bez znehodnocení tradice.',
        paragraphs: [
          'Obrazy starého roucha a starých kožených měchů bývají někdy chybně vykládány jako pohrdání Starým zákonem nebo jako zrušení křesťanského postu. Pozorné čtení textu ale ukazuje jemnější a hlubší smysl.',
          'Předně Ježíš půst neruší – ve 20. verši výslovně předpovídá, že až bude „ženich odňat“ (narážka na jeho umučení a kříž), jeho učedníci se postit budou. Půst ale nesmí být mechanický: má svůj čas a svůj vztahový smysl, jímž je touha po přítomnosti Krista.',
          'Podobenství o nové záplatě a kvasícím mladém víně pak míří proti snaze „přilepit“ evangelium jen jako drobný doplněk k dosavadnímu strnulému formalismu. Staré vyschlé měchy by pod tlakem kvašení praskly; stejně tak novost Božího království a daru Ducha svatého nežádá pouhou kosmetickou úpravu zvyků, ale otevřené, proměněné srdce.',
        ],
        keyTakeaway:
          'Kristus neruší hodnotu postu ani Staré smlouvy, ale učí, že novost evangelia potřebuje živé a pružné srdce, ne jen vnější návyk.',
      },
      {
        id: 'mk-2-diff-abiatar',
        pericopeId: 'mk-2-23-28',
        verseStart: 25,
        verseEnd: 28,
        rangeLabel: 'Mk 2,25–28',
        questionTitle:
          'Proč Marek jmenuje velekněze Abiatara, když v 1. Samuelově byl knězem Achimelech?',
        shortHint:
          'Nejznámější historická nesrovnalost v prvních dvou kapitolách Marka.',
        paragraphs: [
          'Toto místo patří k nejčastěji diskutovaným pasážím Markova evangelia. V 1. knize Samuelově (1 Sam 21,2–7), odkud pochází příběh o Davidovi a posvěcených chlebech v Nobě, nevystupuje velekněz Abiatar, nýbrž jeho otec Achimelech. Abiatar byl v té době Achimelechovým synem a veleknězem po boku krále Davida se stal až později (1 Sam 22,20; 2 Sam 8,17).',
          'Katoličtí biblisté nabízejí dvě poctivá a vzájemně se nevylučující vysvětlení. Podle prvního znamená řecký obrat epi Abiatar archiereós v dobovém židovském citování Písma „v oddílu Písma o veleknězi Abiatarovi“ – podobně jako o pár kapitol později Marek píše „u keře“ (Mk 12,26), čímž označuje konkrétní pasáž knihy Exodus, protože v tehdejších svitcích ještě neexistovala čísla kapitol a veršů. Abiatar byl z celé kněžské rodiny nejznámější, a tak se podle něj mohl označovat celý příběh.',
          'Druhé vysvětlení připomíná učení 2. vatikánského koncilu (konstituce Dei Verbum, čl. 11–12): biblická inspirace neznamená mechanický diktát z nebe, ale pravou spolupráci Boha a lidského autora, který cituje zpaměti a používá dobové vyjadřování. Neomylnost Písma se vztahuje na pravdu potřebnou ke spáse – a tou je zde jasné Kristovo slovo, že „sobota jest pro člověka a nikoli člověk pro sobotu“.',
        ],
        keyTakeaway:
          'Zmínka o slavnějším synu Abiatarovi pravděpodobně označuje známý oddíl Písma nebo ukazuje lidskou paměť při citování; jádrem pasáže je pravda o primátu milosrdenství nad literou předpisu.',
      },
    ],
    verses: [
      {
        verse: 1,
        pericopeId: 'mk-2-1-12',
        text: 'Po několika dnech vešel opět do Kafarnaa.',
      },
      {
        verse: 2,
        pericopeId: 'mk-2-1-12',
        text: 'I proslechlo se, že jest doma, a sešlo se mnoho lidí, takže jich nepojalo ani místo, které bylo přede dveřmi; a mluvil k nim slovo Boží.',
        footnote:
          'Sýkorova poznámka: „Doma“ značí dům Šimona Petra, v němž Ježíš za svého pobývání v Kafarnau bydlel.',
      },
      {
        verse: 3,
        pericopeId: 'mk-2-1-12',
        text: 'Tu přišli k němu s ochrnulým — nesli ho čtyři —',
      },
      {
        verse: 4,
        pericopeId: 'mk-2-1-12',
        text: 'a nemohouce pro zástup přinésti ho k němu, odkryli střechu nad ním, a učinivše otvor, spustili lože, na němž ochrnulý ležel.',
      },
      {
        verse: 5,
        pericopeId: 'mk-2-1-12',
        text: 'Ježíš vida víru jejich, řekl ochrnulému: „Synu, odpouštějí se tobě hříchy tvé.“',
      },
      {
        verse: 6,
        pericopeId: 'mk-2-1-12',
        text: 'Seděli pak tam někteří ze zákoníků a myslili ve svém srdci:',
      },
      {
        verse: 7,
        pericopeId: 'mk-2-1-12',
        text: '„Co tento tak mluví? Rouhá se; kdo může odpouštěti hříchy, leč jediný Bůh?“',
      },
      {
        verse: 8,
        pericopeId: 'mk-2-1-12',
        text: 'Ale Ježíš seznav hned duchem svým, že tak myslí u sebe, řekl jim: „Proč myslíte ty věci ve svém srdci?',
      },
      {
        verse: 9,
        pericopeId: 'mk-2-1-12',
        text: 'Co jest snazší, říci ochrnulému: ‚Odpouštějí se tobě hříchy‘, či říci: ‚Vstaň, vezmi lože své a choď‘?',
      },
      {
        verse: 10,
        pericopeId: 'mk-2-1-12',
        text: 'Abyste však věděli, že má moc Syn člověka na zemi odpouštěti hříchy,“ — dí ochrnulému —:',
      },
      {
        verse: 11,
        pericopeId: 'mk-2-1-12',
        text: '„Pravím tobě: ‚Vstaň, vezmi lože své a jdi domů.‘“',
      },
      {
        verse: 12,
        pericopeId: 'mk-2-1-12',
        text: 'On vstal hned a vzav lože své, odešel přede všemi, takže všichni se divili a chválili Boha řkouce: „Nikdy jsme nic takového neviděli.“',
      },
      {
        verse: 13,
        pericopeId: 'mk-2-13-17',
        text: 'I vyšel opět k moři a veškeren lid přicházel k němu; i učil je.',
      },
      {
        verse: 14,
        pericopeId: 'mk-2-13-17',
        text: 'A když šel kolem, spatřil Leviho, syna Alfeova, an sedí u celnice, i řekl mu: „Pojď za mnou.“ On vstav šel za ním.',
      },
      {
        verse: 15,
        pericopeId: 'mk-2-13-17',
        text: 'Když byl u stolu v jeho domě, také mnozí celníci a hříšníci stolovali s Ježíšem a s učedníky jeho; neboť mnoho jich bylo mezi těmi, kteří ho následovali.',
      },
      {
        verse: 16,
        pericopeId: 'mk-2-13-17',
        text: 'Zákoníci však a fariseové vidouce, že jí s celníky a hříšníky, řekli učedníkům jeho: „Proč s celníky a hříšníky jí a pije Mistr váš?“',
      },
      {
        verse: 17,
        pericopeId: 'mk-2-13-17',
        text: 'Uslyšev to Ježíš, řekl jim: „Nepotřebují zdraví lékaře, nýbrž chorobní; nepřišelť jsem volat spravedlivé, nýbrž hříšníky.“',
      },
      {
        verse: 18,
        pericopeId: 'mk-2-18-22',
        text: 'Učedníci Janovi a fariseové měli právě půst; i přišli a řekli mu: „Proč učedníci Janovi a učedníci farisejští se postí, tvoji učedníci však se nepostí?“',
      },
      {
        verse: 19,
        pericopeId: 'mk-2-18-22',
        text: 'Ježíš jim řekl: „Mohou se postit svatebníci, pokud jest ženich s nimi? Dokud mají ženicha mezi sebou, nemohou se postit.',
      },
      {
        verse: 20,
        pericopeId: 'mk-2-18-22',
        text: 'Přijdou však dnové, kdy ženich bude odňat od nich, a tehda postí se v těch dnech.',
      },
      {
        verse: 21,
        pericopeId: 'mk-2-18-22',
        text: 'Nikdo nepřišívá laty ze sukna nového k rouchu starému, sic ta nová záplata odtrhne kus od starého, a vznikne díra horší.',
      },
      {
        verse: 22,
        pericopeId: 'mk-2-18-22',
        text: 'A nikdo nevlévá vína mladého do měchů starých; sic víno roztrhne měchy, víno vyteče a měchy se zničí; ale víno mladé má se vlévati do měchů nových.“',
      },
      {
        verse: 23,
        pericopeId: 'mk-2-23-28',
        text: 'Když Pán šel jednou v sobotu obilím, učedníci jeho počali cestou trhati klasy.',
      },
      {
        verse: 24,
        pericopeId: 'mk-2-23-28',
        text: 'Fariseové mu řekli: „Hle, proč dělají v sobotu, co není dovoleno?“',
      },
      {
        verse: 25,
        pericopeId: 'mk-2-23-28',
        text: 'I řekl jim: „Nikdy jste nečetli, co David učinil, když měl nouzi a hlad, on i ti, kteří byli s ním?',
        footnote:
          'Odkaz na 1. knihu Samuelovu (Královskou) 21,2–7 o Davidovi v Nobě.',
      },
      {
        verse: 26,
        pericopeId: 'mk-2-23-28',
        text: 'Kterak za velekněze Abiatara vešel do domu Božího a jedl chleby předkladné, jichž není dovoleno jísti leč kněžím, a dal i těm, kteří byli s ním?“',
      },
      {
        verse: 27,
        pericopeId: 'mk-2-23-28',
        text: 'I pravil jim: „Sobota jest pro člověka a nikoli člověk pro sobotu;',
      },
      {
        verse: 28,
        pericopeId: 'mk-2-23-28',
        text: 'proto Syn člověka jest pánem i soboty.“',
      },
    ],
  },
];
