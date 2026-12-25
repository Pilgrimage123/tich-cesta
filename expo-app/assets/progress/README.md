# Vlastní vrstvy vizuálu pokroku

Zde můžeš vložit vlastní PNG nebo SVG vrstvy věnce:
- `wreath-base.png` (základní kruh věnce)
- `ornament-lit.png` (rozsvícená ozdoba)
- `candle-unlit.png` / `candle-lit.png` (svíčky)

Komponenta `src/components/ProgressVisual.tsx` přijímá volitelný prop `customAssets`, díky kterému lze výchozí SVG vrstvy vyměnit bez zásahu do obrazovek.
