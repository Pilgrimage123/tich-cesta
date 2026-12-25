import { getWeekDatesIso, WEEKDAY_LABELS } from '../utils/dateUtils';

export type DayCategory =
  | 'modlitba'
  | 'služba'
  | 'vztahy'
  | 'ticho'
  | 'písmo'
  | 'neděle';

export interface ResourceLink {
  label: string;
  url: string;
}

export interface DayEntry {
  id: string;
  dayNumber: number;
  weekdayIndex: number;
  dateIso: string;
  weekdayLabel: string;
  title: string;
  category: DayCategory;
  challengeText: string;
  isMajorDay: boolean;
  candleIndex?: number;
  ornamentIndex?: number;
  links?: ResourceLink[];
  audioUrl?: string;
  audioDurationSec?: number;
  reflectionTitle: string;
  reflectionText: string;
}

export interface SeasonData {
  id: string;
  title: string;
  subtitle: string;
  days: DayEntry[];
}

export const CATEGORY_LABELS: Record<DayCategory, string> = {
  modlitba: 'Modlitba',
  služba: 'Služba',
  vztahy: 'Vztahy',
  ticho: 'Ticho',
  písmo: 'Písmo',
  neděle: 'Neděle',
};

export const PUBLIC_TEST_AUDIO_INTRO =
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3';

export const PUBLIC_TEST_AUDIO_SUNDAY =
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

export function buildSampleSeason(referenceDate: Date = new Date()): SeasonData {
  const weekDates = getWeekDatesIso(referenceDate);

  return {
    id: 'ticha-cesta-tyden-1',
    title: 'Tichá cesta',
    subtitle: 'Týden očekávání a vděčnosti',
    days: [
      {
        id: 'den-1',
        dayNumber: 1,
        weekdayIndex: 0,
        dateIso: weekDates[0],
        weekdayLabel: WEEKDAY_LABELS[0],
        title: 'Pět minut ticha',
        category: 'ticho',
        challengeText:
          'Dnes odlož telefon na pět minut, sedni si rovně a v tichu si uvědom, že jsi před Bohem přesně takový, jaký jsi.',
        isMajorDay: false,
        ornamentIndex: 0,
        links: [
          {
            label: 'Ranní modlitba (Pastorace.cz)',
            url: 'https://www.pastorace.cz',
          },
          {
            label: 'Denní čtení – Liturgie.cz',
            url: 'https://www.liturgie.cz',
          },
        ],
        audioUrl: PUBLIC_TEST_AUDIO_INTRO,
        audioDurationSec: 425,
        reflectionTitle: 'Začít v tichu, ne ve spěchu',
        reflectionText:
          'Často máme pocit, že duchovní život začíná až tehdy, když ze sebe vydáme dokonalou modlitbu. Evangelium nás ale zve k opaku: nejdříve se zastavit a nechat Boha, aby byl s námi.\n\nTěch pět minut dnes nemusí přinést žádný velký pocit ani hlubokou myšlenku. Stačí jen zůstat. Při nádechu můžeš tiše říkat: „Pane, jsem tady,“ a při výdechu: „A Ty jsi se mnou.“\n\nPokud chceš prohloubit dnešní zastavení, přečti si krátký úryvek z Žalmu 46 na https://www.bible.com/cs a vrať se k němu večer před spaním.',
      },
      {
        id: 'den-2',
        dayNumber: 2,
        weekdayIndex: 1,
        dateIso: weekDates[1],
        weekdayLabel: WEEKDAY_LABELS[1],
        title: 'Slovo vděčnosti',
        category: 'vztahy',
        challengeText:
          'Napiš nebo řekni jednomu člověku konkrétní větu vděčnosti za něco malého, co pro tebe v poslední době udělal.',
        isMajorDay: false,
        ornamentIndex: 1,
        links: [
          {
            label: 'Zprávy z církve – Církev.cz',
            url: 'https://www.cirkev.cz',
          },
        ],
        reflectionTitle: 'Vděčnost mění úhel pohledu',
        reflectionText:
          'Někdy bereme laskavost druhých jako samozřejmost – zvláště u těch nejbližších. Vyslovené „děkuji za to, jak jsi mi včera pomohl“ má sílu rozjasnit celý den.\n\nVečer si zkus vybavit tři drobnosti, za které jsi dnes vděčný. Není třeba hledat zázraky; stačí teplý čaj, rozhovor, nebo chvilka klidu na cestě domů.',
      },
      {
        id: 'den-3',
        dayNumber: 3,
        weekdayIndex: 2,
        dateIso: weekDates[2],
        weekdayLabel: WEEKDAY_LABELS[2],
        title: 'Kousek Písma',
        category: 'písmo',
        challengeText:
          'Přečti si pomalu dnešní evangelium a vyber si jednu jedinou větu, kterou si poneseš s sebou do zbytku dne.',
        isMajorDay: false,
        ornamentIndex: 2,
        links: [
          {
            label: 'Česká bible online',
            url: 'https://www.bible.com/cs',
          },
        ],
        reflectionTitle: 'Jedna věta stačí',
        reflectionText:
          'Boží slovo není učebnice, kterou musíme přečíst co nejrychleji. Stačí si všimnout jediného obrazu nebo slova, které v nás probudí otázku nebo útěchu.\n\nZkus si tu větu opsat do zápisníku nebo na malý papírek a v průběhu odpoledne se na ni krátce podívej.',
      },
      {
        id: 'den-4',
        dayNumber: 4,
        weekdayIndex: 3,
        dateIso: weekDates[3],
        weekdayLabel: WEEKDAY_LABELS[3],
        title: 'Tichá modlitba za druhého',
        category: 'modlitba',
        challengeText:
          'Vzpomeň si na někoho, kdo to teď nemá jednoduché, a pomodli se za něj jednoduchý Otčenáš nebo krátkou prosbu.',
        isMajorDay: false,
        ornamentIndex: 3,
        reflectionTitle: 'Nést druhého v modlitbě',
        reflectionText:
          'Nemůžeme vyřešit všechny bolesti kolem nás, ale můžeme se za lidi kolem sebe stavět před Boha. Přímluvná modlitba rozšiřuje srdce a učí nás dívat se na svět očima milosrdenství.\n\nKlidně dnes napiš dotyčnému krátkou zprávu jen tehdy, pokud víš, že mu to udělá radost. I tichá modlitba bez velkých slov má svou váhu.',
      },
      {
        id: 'den-5',
        dayNumber: 5,
        weekdayIndex: 4,
        dateIso: weekDates[4],
        weekdayLabel: WEEKDAY_LABELS[4],
        title: 'Nenápadná služba',
        category: 'služba',
        challengeText:
          'Udělej dnes jeden malý skutek pomoci doma nebo v práci, aniž bys o něm mluvil nebo čekal pochvalu.',
        isMajorDay: false,
        ornamentIndex: 4,
        reflectionTitle: 'Radost z maličkostí',
        reflectionText:
          'Duchovní růst se zřídka odehrává ve velkých gestech. Mnohem častěji se rodí ve chvíli, kdy uklidíme šálek, který jsme tam nenechali, nebo trpělivě vyslechneme kolegu.\n\nNenápadná služba nás osvobozuje od potřeby být pořád vidět a přináší tichý pokoj.',
      },
      {
        id: 'den-6',
        dayNumber: 6,
        weekdayIndex: 5,
        dateIso: weekDates[5],
        weekdayLabel: WEEKDAY_LABELS[5],
        title: 'Ztišení před nedělí',
        category: 'ticho',
        challengeText:
          'Vypni dnes večer zbytečná oznámení alespoň hodinu před spaním a v krátké modlitbě odevzdej celý uplynulý týden.',
        isMajorDay: false,
        ornamentIndex: 5,
        links: [
          {
            label: 'Večerní zpytování svědomí (Pastorace.cz)',
            url: 'https://www.pastorace.cz',
          },
        ],
        reflectionTitle: 'Odevzdat, co se povedlo i nepovedlo',
        reflectionText:
          'Na konci týdne bývá snadné vidět jen nedokončené úkoly. Dnes si ale zkus dovolit zavřít týden smířeně.\n\nCo se podařilo? Poděkuj za to. Co se nepovedlo? Nech to být v Božím milosrdenství a připrav své srdce na neděli jako na den odpočinku.',
      },
      {
        id: 'den-7',
        dayNumber: 7,
        weekdayIndex: 6,
        dateIso: weekDates[6],
        weekdayLabel: WEEKDAY_LABELS[6],
        title: 'Nedělní zastavení',
        category: 'neděle',
        challengeText:
          'Zastav se dnes na chvíli u nedělního audio zamyšlení a prožij neděli jako dar – bez spěchu a pocitu, že musíš něco dohánět.',
        isMajorDay: true,
        candleIndex: 0,
        links: [
          {
            label: 'Nedělní evangelium – Liturgie.cz',
            url: 'https://www.liturgie.cz',
          },
          {
            label: 'Vatican News v češtině',
            url: 'https://www.vaticannews.va/cs.html',
          },
        ],
        audioUrl: PUBLIC_TEST_AUDIO_SUNDAY,
        audioDurationSec: 372,
        reflectionTitle: 'Světlo, které svítí v tichu',
        reflectionText:
          'Neděle není jen pauza mezi dvěma pracovními týdny. V křesťanské tradici je to první den – den světla, nový začátek.\n\nAť už byl tvůj uplynulý týden jakýkoli, dnešní pozvání je jednoduché: pustit si krátké audio zamyšlení, zhluboka se nadechnout a znovu objevit, že Bůh ti jde vstříc.\n\nPlné texty nedělní liturgie najdeš kdykoli na https://www.liturgie.cz. Kéž tě toto nedělní světlo provází do všech dní, které přicházejí.',
      },
    ],
  };
}
