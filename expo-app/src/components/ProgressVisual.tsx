import React, { useMemo } from 'react';
import { Image, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import type { ColorPalette } from '../theme/colors';

export interface CustomWreathAssets {
  baseLayer?: ImageSourcePropType;
  ornamentLit?: ImageSourcePropType;
  candleUnlit?: ImageSourcePropType;
  candleLit?: ImageSourcePropType;
}

interface ProgressVisualProps {
  completedOrnaments: number[];
  completedCandles: number[];
  palette: ColorPalette;
  size?: number;
  customAssets?: CustomWreathAssets;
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
 * Každý splněný všední den rozsvítí jednu ozdobu, neděle zapálí svíčku.
 * Přes prop `customAssets` lze vrstvy snadno vyměnit za vlastní PNG z assets/progress/.
 */
export function ProgressVisual({
  completedOrnaments,
  completedCandles,
  palette,
  size = 276,
  customAssets,
}: ProgressVisualProps) {
  const ornamentSet = useMemo(
    () => new Set(completedOrnaments),
    [completedOrnaments],
  );
  const candleSet = useMemo(
    () => new Set(completedCandles),
    [completedCandles],
  );

  const ornaments = useMemo(
    () =>
      Array.from({ length: ORNAMENT_COUNT }, (_, i) => {
        const angle = -90 + i * (360 / ORNAMENT_COUNT);
        const radius = i % 2 === 0 ? 116 : 94;
        return { index: i, ...polar(radius, angle), lit: ornamentSet.has(i) };
      }),
    [ornamentSet],
  );

  const foliageArcs = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => {
        const angle = i * 10;
        return {
          index: i,
          p1: polar(105, angle),
          p2: polar(118 + (i % 3) * 4, angle + 14),
          p3: polar(90 - (i % 2) * 3, angle + 12),
          dark: i % 2 === 0,
        };
      }),
    [],
  );

  const candles = useMemo(
    () =>
      CANDLE_ANGLES_DEG.map((angle, i) => ({
        index: i,
        ...polar(56, angle),
        lit: candleSet.has(i),
      })),
    [candleSet],
  );

  return (
    <View style={styles.container}>
      <View style={{ width: size, height: size }}>
        {customAssets?.baseLayer ? (
          <Image
            source={customAssets.baseLayer}
            style={StyleSheet.absoluteFill}
            resizeMode="contain"
          />
        ) : null}

        <Svg width={size} height={size} viewBox="0 0 320 320">
          <Defs>
            <RadialGradient id="wreathHalo" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#D9B25F" stopOpacity="0.18" />
              <Stop offset="68%" stopColor="#D9B25F" stopOpacity="0.04" />
              <Stop offset="100%" stopColor="#D9B25F" stopOpacity="0" />
            </RadialGradient>
            <RadialGradient id="ornamentGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#F5D98B" stopOpacity="0.95" />
              <Stop offset="50%" stopColor="#C59A3D" stopOpacity="0.35" />
              <Stop offset="100%" stopColor="#C59A3D" stopOpacity="0" />
            </RadialGradient>
            <RadialGradient id="candleFlameGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#FFE9A3" stopOpacity="0.92" />
              <Stop offset="45%" stopColor="#E6B24E" stopOpacity="0.38" />
              <Stop offset="100%" stopColor="#E6B24E" stopOpacity="0" />
            </RadialGradient>
            <LinearGradient id="candleBodyLit" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0%" stopColor="#EFE3C8" />
              <Stop offset="45%" stopColor="#FFFDF7" />
              <Stop offset="100%" stopColor="#DFCFAF" />
            </LinearGradient>
            <LinearGradient id="candleBodyUnlit" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0%" stopColor="#C8C0AE" />
              <Stop offset="50%" stopColor="#DED7C8" />
              <Stop offset="100%" stopColor="#B8B09E" />
            </LinearGradient>
          </Defs>

          <Circle cx={CX} cy={CY} r="154" fill="url(#wreathHalo)" />

          {!customAssets?.baseLayer && (
            <G>
              <Circle
                cx={CX}
                cy={CY}
                r="105"
                fill="none"
                stroke="#253E32"
                strokeWidth="36"
              />
              <Circle
                cx={CX}
                cy={CY}
                r="105"
                fill="none"
                stroke="#355543"
                strokeWidth="28"
                strokeDasharray="16 8"
              />
              {foliageArcs.map((twig) => (
                <G key={twig.index}>
                  <Path
                    d={`M ${twig.p1.x.toFixed(1)} ${twig.p1.y.toFixed(1)} L ${twig.p2.x.toFixed(1)} ${twig.p2.y.toFixed(1)}`}
                    stroke={twig.dark ? '#2D4B3B' : '#3E634D'}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <Path
                    d={`M ${twig.p1.x.toFixed(1)} ${twig.p1.y.toFixed(1)} L ${twig.p3.x.toFixed(1)} ${twig.p3.y.toFixed(1)}`}
                    stroke={twig.dark ? '#385B46' : '#243C30'}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </G>
              ))}
              <Circle
                cx={CX}
                cy={CY}
                r="105"
                fill="none"
                stroke="#C59A3D"
                strokeWidth="0.9"
                strokeDasharray="6 14"
                opacity="0.42"
              />
            </G>
          )}

          {/* 24 pozic pro ozdoby (všední dny) */}
          <G>
            {ornaments.map((orn) => (
              <G key={orn.index}>
                {orn.lit ? (
                  <>
                    <Circle
                      cx={orn.x}
                      cy={orn.y}
                      r="16"
                      fill="url(#ornamentGlow)"
                    />
                    <Circle
                      cx={orn.x}
                      cy={orn.y}
                      r="6.2"
                      fill="#C59A3D"
                      stroke="#FFF6DC"
                      strokeWidth="1.2"
                    />
                    <Circle
                      cx={orn.x - 1.8}
                      cy={orn.y - 1.8}
                      r="1.6"
                      fill="#FFFDF5"
                      opacity="0.9"
                    />
                  </>
                ) : (
                  <Circle
                    cx={orn.x}
                    cy={orn.y}
                    r="4"
                    fill="none"
                    stroke="#EFE6D2"
                    strokeWidth="1.1"
                    opacity="0.34"
                  />
                )}
              </G>
            ))}
          </G>

          {/* 4 svíčky (neděle / hlavní dny) */}
          <G>
            <Circle
              cx={CX}
              cy={CY}
              r="76"
              fill="none"
              stroke="#C59A3D"
              strokeWidth="0.75"
              opacity="0.28"
            />
            {candles.map((candle) => (
              <G
                key={candle.index}
                transform={`translate(${candle.x}, ${candle.y})`}
              >
                {candle.lit && (
                  <Circle
                    cx="0"
                    cy="-18"
                    r="28"
                    fill="url(#candleFlameGlow)"
                  />
                )}
                <Ellipse
                  cx="0"
                  cy="15"
                  rx="11"
                  ry="4"
                  fill="#0E1A2B"
                  opacity="0.22"
                />
                <Rect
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
                  opacity={candle.lit ? 1 : 0.72}
                />
                <Ellipse
                  cx="0"
                  cy="-12"
                  rx="8.5"
                  ry="2.6"
                  fill={candle.lit ? '#FFFDF7' : '#D4CDBE'}
                />
                <Rect
                  x="-8.5"
                  y="3"
                  width="17"
                  height="2"
                  fill="#C59A3D"
                  opacity={candle.lit ? 0.85 : 0.35}
                />
                <Line
                  x1="0"
                  y1="-12"
                  x2="0"
                  y2="-16.5"
                  stroke="#3A3127"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {candle.lit && (
                  <G>
                    <Path
                      d="M 0 -30 C 4.6 -24 5.2 -19 0 -15.5 C -5.2 -19 -4.6 -24 0 -30 Z"
                      fill="#E8A435"
                    />
                    <Path
                      d="M 0 -26 C 2.4 -22.5 2.7 -19 0 -16.8 C -2.7 -19 -2.4 -22.5 0 -26 Z"
                      fill="#FFF4C2"
                    />
                  </G>
                )}
              </G>
            ))}
            <Path
              d="M 160 151 L 160 169 M 151 160 L 169 160"
              stroke="#C59A3D"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.55"
            />
          </G>
        </Svg>
      </View>

      <Text style={[styles.caption, { color: palette.textMuted }]}>
        {completedOrnaments.length} / 24 ozdob  ·  {completedCandles.length} / 4 svíčky
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
});
