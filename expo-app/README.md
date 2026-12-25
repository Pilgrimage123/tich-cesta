# Tichá cesta — Expo mobilní aplikace (Fáze 1)

Klidný denní průvodce katolickým duchovním růstem v češtině (Expo + React Native + TypeScript + Expo Router).

## Spuštění na Android telefonu přes Expo Go

```bash
cd expo-app
npm install
npx tsc --noEmit
npx expo start
```

Pokud telefon a počítač nejsou na stejné Wi-Fi síti (nebo firewall blokuje spojení), použij tunel:

```bash
npx expo start --tunnel
```

Poté otevři aplikaci **Expo Go** na Android telefonu a naskenuj QR kód z terminálu.

## Výměna vrstev věnce

Do složky `assets/progress/` můžeš později přidat vlastní PNG/SVG vrstvy (základ věnce, ozdoby, svíčky) a předat je komponentě `ProgressVisual` přes prop `customAssets`.
