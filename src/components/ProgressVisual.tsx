import { useMemo } from 'react';

export interface CustomWreathAssets {
  baseLayerSrc?: string;
  ornamentOnSrc?: string;
  candleOffSrc?: string;
  candleOnSrc?: string;
}

interface ProgressVisualProps {
  /** Indexy rozsvícených ozdob (0..23) – každý splněný všední den rozsvítí jednu */
  completedOrnaments: number[];
  /** Indexy zapálených svíček (0..3) – každá splněná neděle zapálí jednu */
  completedCandles: number[];
  /** Vlastní vrstvy (PNG/SVG) pro snadnou výměnu ze složky assets/progress/ */
  customAssets?: CustomWreathAssets;
  totalLitCount: number;
  totalCandleCount: number;
  className?: string;
}

const CX = 160;
const CY = 160;
const ORNAMENT_COUNT = 24;
const CANDLE_ANGLES_DEG = [-135, -45, 45, 135] as const;

function polar(radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(rad),
    y: CY + radius * Math.sin(rad),
  };
}

/**
 * Vrstvený SVG věnec se 4 svíčkami a 24 pozicemi pro ozdoby.
 * Vrstva 1: základ věnce (jehličí / větvičky)
 * Vrstva 2: 24 ozdob po obvodu (splněný všední den rozsvítí pozici)
 * Vrstva 3: 4 svíčky (splněná neděle zapálí svíčku s plamenem)
 */
export function ProgressVisual({
  completedOrnaments,
  completedCandles,
  customAssets,
  totalLitCount,
  totalCandleCount,
  className = '',
}: ProgressVisualProps) {
  const ornamentSet = useMemo(
    () => new Set(completedOrnaments),
    [completedOrnaments],
  );
  const candleSet = useMemo(() => new Set(completedCandles), [completedCandles]);

  // 24 pozic rovnoměrně rozmístěných po obvodu (střídavě vnitřní a vnější poloměr)
  const ornaments = useMemo(() => {
    return Array.from({ length: ORNAMENT_COUNT }, (_, i) => {
      const angle = -90 + i * (360 / ORNAMENT_COUNT);
      const radius = i % 2 === 0 ? 116 : 94;
      const pos = polar(radius, angle);
      return { index: i, ...pos, lit: ornamentSet.has(i) };
    });
  }, [ornamentSet]);

  // Jemné větvičky tvořící organickou texturu věnce
  const foliageArcs = useMemo(() => {
    return Array.from({ length: 36 }, (_, i) => {
      const angle = i * 10;
      const p1 = polar(105, angle);
      const p2 = polar(118 + (i % 3) * 4, angle + 14);
      const p3 = polar(90 - (i % 2) * 3, angle + 12);
      return { index: i, p1, p2, p3, dark: i % 2 === 0 };
    });
  }, []);

  // 4 svíčky umístěné symetricky v kruhu
  const candles = useMemo(() => {
    return CANDLE_ANGLES_DEG.map((angle, i) => {
      const pos = polar(56, angle);
      return { index: i, x: pos.x, y: pos.y, lit: candleSet.has(i) };
    });
  }, [candleSet]);

  return (
    <div
      className={`relative mx-auto flex flex-col items-center justify-center ${className}`}
      data-testid="progress-wreath"
      data-ornaments-lit={completedOrnaments.length}
      data-candles-lit={completedCandles.length}
    >
      <div className="relative h-[268px] w-[268px] sm:h-[304px] sm:w-[304px]">
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full select-none"
          role="img"
          aria-label={`Věnec pokroku: rozsvíceno ${totalLitCount} z 24 ozdob a zapáleno ${totalCandleCount} ze 4 svíček`}
        >
          <defs>
            <radialGradient id="wreathHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D9B25F" stopOpacity="0.18" />
              <stop offset="68%" stopColor="#D9B25F" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#D9B25F" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="ornamentGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5D98B" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#C59A3D" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#C59A3D" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="candleFlameGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE9A3" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#E6B24E" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#E6B24E" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="candleBodyLit" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EFE3C8" />
              <stop offset="45%" stopColor="#FFFDF7" />
              <stop offset="100%" stopColor="#DFCFAF" />
            </linearGradient>

            <linearGradient id="candleBodyUnlit" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C8C0AE" />
              <stop offset="50%" stopColor="#DED7C8" />
              <stop offset="100%" stopColor="#B8B09E" />
            </linearGradient>
          </defs>

          {/* Vrstva 0: Jemná záře v pozadí */}
          <circle cx={CX} cy={CY} r="154" fill="url(#wreathHalo)" />

          {/* Vrstva 1: Základ věnce (nahraditelné obrázkem customAssets.baseLayerSrc) */}
          {customAssets?.baseLayerSrc ? (
            <image
              href={customAssets.baseLayerSrc}
              x="0"
              y="0"
              width="320"
              height="320"
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
            <g aria-hidden="true">
              {/* Vnitřní a vnější jemný stín kruhu */}
              <circle
                cx={CX}
                cy={CY}
                r="105"
                fill="none"
                stroke="#253E32"
                strokeWidth="36"
                className="opacity-90 dark:opacity-95"
              />
              <circle
                cx={CX}
                cy={CY}
                r="105"
                fill="none"
                stroke="#355543"
                strokeWidth="28"
                strokeDasharray="16 8"
              />
              {/* Jednotlivé větvičky po obvodu */}
              {foliageArcs.map((twig) => (
                <g key={twig.index}>
                  <path
                    d={`M ${twig.p1.x.toFixed(1)} ${twig.p1.y.toFixed(1)} L ${twig.p2.x.toFixed(1)} ${twig.p2.y.toFixed(1)}`}
                    stroke={twig.dark ? '#2D4B3B' : '#3E634D'}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M ${twig.p1.x.toFixed(1)} ${twig.p1.y.toFixed(1)} L ${twig.p3.x.toFixed(1)} ${twig.p3.y.toFixed(1)}`}
                    stroke={twig.dark ? '#385B46' : '#243C30'}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </g>
              ))}
              {/* Jemná zlatá nit ovíjející věnec */}
              <circle
                cx={CX}
                cy={CY}
                r="105"
                fill="none"
                stroke="#C59A3D"
                strokeWidth="0.9"
                strokeDasharray="6 14"
                opacity="0.42"
              />
            </g>
          )}

          {/* Vrstva 2: 24 ozdob po obvodu (všední dny) */}
          <g>
            {ornaments.map((orn) => (
              <g key={orn.index}>
                {orn.lit && (
                  <circle
                    cx={orn.x}
                    cy={orn.y}
                    r="16"
                    fill="url(#ornamentGlow)"
                    className="transition-opacity duration-500"
                  />
                )}
                {orn.lit ? (
                  <>
                    <circle
                      cx={orn.x}
                      cy={orn.y}
                      r="6.2"
                      fill="#C59A3D"
                      stroke="#FFF6DC"
                      strokeWidth="1.2"
                      className="transition-all duration-300"
                    />
                    <circle
                      cx={orn.x - 1.8}
                      cy={orn.y - 1.8}
                      r="1.6"
                      fill="#FFFDF5"
                      opacity="0.9"
                    />
                  </>
                ) : (
                  <circle
                    cx={orn.x}
                    cy={orn.y}
                    r="4"
                    fill="none"
                    stroke="#EFE6D2"
                    strokeWidth="1.1"
                    opacity="0.32"
                  />
                )}
              </g>
            ))}
          </g>

          {/* Vrstva 3: Středový kruh a 4 svíčky (neděle / hlavní dny) */}
          <g>
            <circle
              cx={CX}
              cy={CY}
              r="76"
              fill="none"
              stroke="#C59A3D"
              strokeWidth="0.75"
              opacity="0.28"
            />
            {candles.map((candle) => (
              <g key={candle.index} transform={`translate(${candle.x}, ${candle.y})`}>
                {/* Záře zapálené svíčky */}
                {candle.lit && (
                  <circle
                    cx="0"
                    cy="-18"
                    r="28"
                    fill="url(#candleFlameGlow)"
                  />
                )}
                {/* Stín pod svíčkou */}
                <ellipse
                  cx="0"
                  cy="15"
                  rx="11"
                  ry="4"
                  fill="#0E1A2B"
                  opacity="0.22"
                />
                {/* Podstavec / voskové tělo */}
                <rect
                  x="-8.5"
                  y="-12"
                  width="17"
                  height="27"
                  rx="3.5"
                  fill={
                    candle.lit
                      ? 'url(#candleBodyLit)'
                      : 'url(#candleBodyUnlit)'
                  }
                  stroke={candle.lit ? '#DFCFAF' : '#AFA590'}
                  strokeWidth={candle.lit ? '0.6' : '0.8'}
                  opacity={candle.lit ? 1 : 0.85}
                />
                {/* Horní okraj vosku */}
                <ellipse
                  cx="0"
                  cy="-12"
                  rx="8.5"
                  ry="2.6"
                  fill={candle.lit ? '#FFFDF7' : '#D4CDBE'}
                  stroke={candle.lit ? '#DFCFAF' : '#AFA590'}
                  strokeWidth="0.6"
                />
                {/* Zlatá stužka na svíčce */}
                <rect
                  x="-8.5"
                  y="3"
                  width="17"
                  height="2"
                  fill="#C59A3D"
                  opacity={candle.lit ? 0.85 : 0.35}
                />
                {/* Knot */}
                <line
                  x1="0"
                  y1="-12"
                  x2="0"
                  y2="-16.5"
                  stroke="#3A3127"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {/* Plamen při splněné neděli */}
                {candle.lit && (
                  <g className="flame-animate">
                    <path
                      d="M 0 -30 C 4.6 -24 5.2 -19 0 -15.5 C -5.2 -19 -4.6 -24 0 -30 Z"
                      fill="#E8A435"
                    />
                    <path
                      d="M 0 -26 C 2.4 -22.5 2.7 -19 0 -16.8 C -2.7 -19 -2.4 -22.5 0 -26 Z"
                      fill="#FFF4C2"
                    />
                  </g>
                )}
              </g>
            ))}
            {/* Jemný středový křížek / hvězda */}
            <path
              d="M 160 151 L 160 169 M 151 160 L 169 160"
              stroke="#C59A3D"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        </svg>
      </div>

      {/* Klidný neorámovaný popisek pokroku (zero-pill) */}
      <div className="mt-2 flex items-center gap-2 text-xs font-medium tracking-wide text-[var(--color-text-muted)] tabular-nums">
        <span>{totalLitCount} / 24 ozdob</span>
        <span aria-hidden="true">·</span>
        <span>{totalCandleCount} / 4 svíčky</span>
      </div>
    </div>
  );
}
