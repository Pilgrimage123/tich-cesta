# Specifikace projektu – Denní duchovní průvodce (Fáze 1)

Mobilní aplikace inspirovaná aplikací **RiseApp** – klidný, teplý a minimalistický denní průvodce katolickým duchovním růstem během celého roku. Bez reklam, žebříčků, streak tlaku a rušivých prvků.

- **Cílová platforma:** Expo (React Native + TypeScript + Expo Router) – Android / iOS
- **Jazyk rozhraní a obsahu:** Čeština
- **Rozsah Fáze 1:** 100 % lokální běh (bez přihlašování, bez backendu, připraveno na pozdější cloud sync a notifikace)

---

## 1. Design a vizuální identita

- **Nálada a principy:** Klid, ticho, prostor k dýchání, vlídný tón bez tlaku na výkon („zmeškaný den není selhání“).
- **Barevná paleta (světlý i tmavý režim + režim podle systému):**

| Token | Světlý režim | Tmavý režim | Použití |
| --- | --- | --- | --- |
| `background` | `#F8F4EC` (krémová) | `#0E1A2B` (hluboká noční modrá) | Pozadí obrazovek |
| `surface` | `#FFFDF9` (teplá slonovina) | `#16263D` (tmavě modrá karta) | Karty výzev, panely nastavení |
| `surfaceMuted` | `#EFE9DC` (písková) | `#1F324D` | Neaktivní pilulky, stopy posuvníku |
| `primary` | `#1B2D48` (tmavě modrá) | `#E8C87A` (teplá zlatá) | Hlavní nadpisy, aktivní akcenty |
| `accent` | `#C59A3D` (teplá zlatá) | `#D9B25F` (tlumená zlatá) | Splněné dny, ozdoby, plamen svíčky |
| `accentSoft` | `#F3E6C4` | `#352E1E` | Zvýraznění dnešního dne |
| `text` | `#1A2536` | `#F4EFE6` | Primární text |
| `textMuted` | `#5F6B7A` | `#A7B4C4` | Popisky, časy, zamčené dny |
| `border` | `#E3DAC8` | `#263B57` | Jemné oddělovače |
| `danger` | `#9E3E3E` | `#D97A7A` | Reset progresu |

- **Typografie:** Klidná kombinace dobře čitelného bezpatkového písma pro UI a volitelného serifového akcentu pro nedělní nadpisy a zamyšlení (systémové fonty pro Fázi 1, bez zbytečného zdržení načítáním; snadno rozšiřitelné přes `expo-font`).
- **Haptika:** Jemná odezva přes `expo-haptics` při splnění výzvy, odškrtnutí a přepínání dnů.

---

## 2. Plánovaná struktura složek (Expo Router)

```text
.
├── app/
│   ├── _layout.tsx                # Kořenový Stack + ThemeProvider + načtení uloženého stavu
│   ├── (tabs)/
│   │   ├── _layout.tsx            # Spodní lišta se 2 hlavními záložkami (Dnes, Nastavení)
│   │   ├── index.tsx              # Obrazovka: Domů (Dnes)
│   │   └── settings.tsx           # Obrazovka: Nastavení
│   └── reflection/
│       └── [dayId].tsx            # Obrazovka: Zamyšlení / Audio detail (push ze záložky Dnes)
├── assets/
│   └── progress/                  # Připraveno pro budoucí vlastní PNG/SVG vrstvy věnce
├── src/
│   ├── components/
│   │   ├── WeekStrip.tsx          # Horizontální lišta aktuálního týdne (Po–Ne)
│   │   ├── ProgressVisual.tsx     # Vrstvené SVG věnce (4 svíčky, 24 ozdob)
│   │   ├── DayChallengeCard.tsx   # Karta vybraného dne + tlačítko „Splnit výzvu“
│   │   ├── AudioPlayer.tsx        # Audio přehrávač přes expo-audio (play/pause, seek, rychlost)
│   │   ├── RichTextWithLinks.tsx  # Zobrazení textu s bezpečně klikacími odkazy
│   │   └── TimePickerRow.tsx      # Jednoduchý výběr času připomínky (ranní / večerní)
│   ├── context/
│   │   └── AppStateContext.tsx    # Sdílený stav progresu, nastavení a tématu
│   ├── data/
│   │   └── seasonData.ts          # TypeScript typy období + 7 ukázkových dnů (včetně neděle)
│   ├── services/
│   │   └── storageService.ts      # Rozhraní IStorageService + AsyncStorage implementace
│   ├── theme/
│   │   └── colors.ts              # Definice světlé a tmavé palety
│   └── utils/
│       └── dateUtils.ts           # Pomocné funkce pro týden (Po–Ne), zamykání budoucích dnů
├── app.json                       # Konfigurace Expo aplikace
├── package.json
├── tsconfig.json
└── SPEC.md
```

---

## 3. Volba knihoven (stabilní pro aktuální Expo SDK)

| Knihovna | Účel |
| --- | --- |
| `expo` + `react-native` + `typescript` | Jádro mobilní aplikace |
| `expo-router` | Souborová navigace (záložky + detail zamyšlení) |
| `expo-audio` | Moderní audio přehrávač (nahrazuje zastaralé a odstraněné `expo-av`) – `useAudioPlayer`, `useAudioPlayerStatus`, podpora změny rychlosti (`setPlaybackRate`) a posunu (`seekTo`) |
| `expo-haptics` | Jemná haptická odezva při splnění výzvy a přepínání |
| `@react-native-async-storage/async-storage` | Lokální ukládání splněných dnů a nastavení |
| `react-native-svg` | Čisté vrstvené SVG pro komponentu `ProgressVisual.tsx` |
| `@react-native-community/slider` | Plynulý posuvník času u audio přehrávače |
| `@expo/vector-icons` | Minimalistické ikony (Ionicons / Feather) |
| `expo-linking` | Otevírání klikacích odkazů v prohlížeči |
| `react-native-safe-area-context` | Správné odsazení na zařízeních s výřezem a gestovou lištou |

---

## 4. Datová vrstva

### `src/data/seasonData.ts`

```ts
export interface ResourceLink {
  label: string;
  url: string;
}

export interface DayEntry {
  id: string;                 // např. "2026-12-21" nebo "den-1"
  dayNumber: number;          // 1..24+
  dateIso: string;            // ISO datum YYYY-MM-DD (relativně generované nebo pevné pro ukázku)
  weekdayLabel: string;       // "Po" | "Út" | "St" | "Čt" | "Pá" | "So" | "Ne"
  title: string;              // krátký název dne / výzvy
  category?: 'modlitba' | 'služba' | 'vztahy' | 'ticho' | 'písmo' | 'neděle';
  challengeText: string;      // krátký konkrétní úkol dne
  isMajorDay: boolean;        // true pro neděli / hlavní den (zapálí svíčku)
  candleIndex?: number;       // 0..3 pro nedělní svíčku
  ornamentIndex?: number;     // 0..23 pro všední ozdobu na věnci
  links?: ResourceLink[];     // volitelné klikací odkazy
  audioUrl?: string;          // URL na MP3 zamyšlení
  audioDurationSec?: number;  // orientační délka pro zobrazení před načtením
  reflectionTitle?: string;
  reflectionText: string;     // delší text zamyšlení (může obsahovat markdown/inline odkazy)
}

export interface SeasonData {
  id: string;
  title: string;              // např. "Adventní cesta" / "Klidný týden"
  subtitle: string;
  days: DayEntry[];
}
```

- Ukázková data budou obsahovat **7 realistických dnů v češtině (Po–Ne)** se zaměřením na katolický duchovní růst (modlitba, ticho, laskavost, Písmo, vděčnost, smíření a nedělní evangelijní zamyšlení).
- **Data pro týden budou ukotvena k aktuálnímu týdnu** (pondělí až neděle obsahující dnešní datum, nebo tak, aby byly klikatelné předchozí dny i dnešek a neděle měla funkční veřejnou testovací MP3 URL).
  - Konkrétně: protože uživatel chce otestovat jak kliknutí na předchozí dny, tak zamčené budoucí dny a neděli s MP3, každá neděle i všední den mohou mít zamyšlení, přičemž neděle (7. den) bude mít garantovaně funkční veřejnou HTTPS MP3 URL (ověřitelnou bez API klíčů). Pro snadné testování nedělního audia i uprostřed týdne dáme testovací MP3 URL také do jednoho z dostupných dnů (nebo zobrazíme odkaz „Poslechnout zamyšlení“ u dnešního dne).

### `src/services/storageService.ts`

```ts
export type ThemePreference = 'system' | 'light' | 'dark';

export interface ReminderSettings {
  morningEnabled: boolean;
  morningTime: string;        // "HH:mm", výchozí "07:30"
  eveningEnabled: boolean;
  eveningTime: string;        // "HH:mm", výchozí "20:30"
}

export interface AppSettings {
  theme: ThemePreference;
  reminders: ReminderSettings;
}

export interface UserProgress {
  completedDayIds: string[];
  lastUpdatedAt: string;
}

export interface IStorageService {
  getProgress(): Promise<UserProgress>;
  saveProgress(progress: UserProgress): Promise<void>;
  toggleDayCompleted(dayId: string): Promise<UserProgress>;
  resetProgress(): Promise<UserProgress>;
  getSettings(): Promise<AppSettings>;
  saveSettings(settings: AppSettings): Promise<AppSettings>;
}
```

- `storageService.ts` bude ve Fázi 1 implementován přes `@react-native-async-storage/async-storage`.
- Oddělené rozhraní `IStorageService` umožní ve Fázi 2 snadno přidat synchronizaci (např. Supabase / Firebase) beze změn v UI komponentách.

---

## 5. Obrazovky a uživatelské toky

### 5.1 Domů (Dnes) – `app/(tabs)/index.tsx`
- **Horní lišta týdne (`WeekStrip`):** Horizontální pruh Po–Ne s označením dneška (zlatý rámeček/podklad), splněných dnů (tečka/fajfka) a ikonou zámku u budoucích dnů. Kliknutí na dnešek nebo předchozí den přepne kartu dole. Budoucí dny nejdou otevřít (jemná haptika + klidný popisek).
- **Centrální vizuální progres (`ProgressVisual.tsx`):**
  - Vrstvené SVG věnce:
    1. Základní vrstva (zelený kruhový věnec s jemnými jehličnatými/větvičkovými oblouky).
    2. Vrstva ozdob (**24 pozic** rozmístěných rovnoměrně po obvodu – neaktivní jako jemný obrys, splněný všední den ozdobu rozsvítí teplou zlatou/krémovou).
    3. Vrstva svíček (**4 svíčky** – splněná neděle/hlavní den zapálí svíčku s jemným plamenem a září).
  - Architektura připravená na snadnou výměnu SVG vrstev za vlastní PNG/SVG soubory z `assets/progress/` (přes samostatné renderovací funkce / prop `useCustomAssets`).
- **Spodní karta vybraného dne (`DayChallengeCard`):**
  - Název dne, datum a kategorie.
  - Text denní výzvy a volitelné klikací odkazy.
  - Tlačítko **„Otevřít zamyšlení“** (přechod na `/reflection/[dayId]`, včetně ikony sluchátek pokud den obsahuje audio).
  - Výrazné primární tlačítko **„Splnit výzvu“** / **„Splněno“** (přepíná stav, ukládá do `AsyncStorage`, přehraje jemnou haptiku a okamžitě rozsvítí ozdobu nebo svíčku na věnci).

### 5.2 Zamyšlení / Audio detail – `app/reflection/[dayId].tsx`
- Hlavička s návratem zpět, dnem a názvem zamyšlení.
- **Audio přehrávač (`AudioPlayer.tsx`):**
  - Používá `expo-audio` (`useAudioPlayer`, `useAudioPlayerStatus`).
  - Tlačítko **Play / Pause** (výrazný zlatý/tmavě modrý kruh).
  - Posuvník času (`Slider`) s aktuálním časem a celkovou délkou (`mm:ss`).
  - Přepínač rychlosti přehrávání: **1x**, **1.25x**, **1.5x**.
  - Ošetření stavů načítání, konce přehrávání (reset na začátek) a případné chyby sítě.
- **Text delšího zamyšlení:**
  - Pohodlné typografické odsazení pro klidné čtení.
  - Podpora klikacích odkazů (inline URL i seznam doporučených odkazů dole).
- Možnost označit výzvu dne jako splněnou přímo ze spodní části detailu.

### 5.3 Nastavení – `app/(tabs)/settings.tsx`
- **Vzhled:** Třípolohový přepínač `Systém` / `Světlý` / `Tmavý` (okamžitě se projeví v celé aplikaci a uloží).
- **Připomínky (příprava pro Fázi 2):**
  - Ranní připomínka: přepínač Zap/Vyp + výběr času (např. modální krokový výběr hodin a minut po 15 minutách bez nutnosti nativního modulu nekompatibilního s Expo Go).
  - Večerní připomínka: přepínač Zap/Vyp + výběr času.
  - Klidná poznámka: „Nastavení se nyní ukládá lokálně. Oznámení v telefonu aktivujeme v další fázi.“
- **Správa dat:**
  - Tlačítko **„Resetovat lokální progres“** s potvrzovacím dialogem (`Alert.alert`) pro snadné testování.
- **O aplikaci:** Stručná informace o záměru (klidný průvodce, bez reklam a sledování).

---

## 6. Plán ověření po schválení

1. Kontrola typů: `npx tsc --noEmit` (bez jediné chyby).
2. Inicializace `git` repozitáře (pokud ještě neexistuje) a čistý první commit.
3. Přesný návod a příkaz pro spuštění na Android telefonu přes aplikaci **Expo Go** (`npx expo start`, případně `npx expo start --tunnel`).

---

## 7. Poznámka k aktuálnímu prostředí (Google AI Studio Build)

> **Důležité upozornění:** Aktuální workspace je připraven jako **webový projekt (React + Vite + Tailwind)** běžící na portu `3000`. Přímo uvnitř kontejneru Google AI Studio není dostupný interaktivní Expo Go QR tunel do fyzického telefonu.
>
> Po vašem schválení jsou možné dva postupy:
> 1. **Čistý Expo projekt (dle zadání):** Vygenerujeme kompletní zdrojové soubory pro Expo (React Native + TypeScript + Expo Router + `expo-audio`), které si exportujete / synchronizujete do GitHubu a lokálně spustíte přes `npx expo start` na svém Android telefonu v Expo Go.
> 2. **Rychlý webový náhled zde + Expo soubory:** Pokud si chcete aplikaci okamžitě prohlédnout a vyzkoušet i tady v okně náhledu na portu 3000, můžeme vytvořit interaktivní mobilní náhled (sdílející datový model, paletu a logiku), anebo nechat projekt čistě jako Expo.
