import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as Linking from 'expo-linking';
import type { ColorPalette } from '../theme/colors';

interface RichTextWithLinksProps {
  text: string;
  palette: ColorPalette;
}

const URL_REGEX = /(https?:\/\/[^\s]+)/g;
const TRAILING_PUNCT_REGEX = /[.,;!?)]+$/;

export function RichTextWithLinks({ text, palette }: RichTextWithLinksProps) {
  const paragraphs = text.split('\n\n').filter((p) => p.trim().length > 0);

  return (
    <View style={styles.container}>
      {paragraphs.map((paragraph, pIdx) => {
        const parts = paragraph.split(URL_REGEX);
        return (
          <Text key={pIdx} style={[styles.paragraph, { color: palette.text }]}>
            {parts.map((part, i) => {
              if (/^https?:\/\//.test(part)) {
                const trimmedPunct = part.match(TRAILING_PUNCT_REGEX)?.[0] ?? '';
                const cleanUrl = trimmedPunct
                  ? part.slice(0, -trimmedPunct.length)
                  : part;
                return (
                  <React.Fragment key={i}>
                    <Text
                      style={[styles.link, { color: palette.accent }]}
                      onPress={() => void Linking.openURL(cleanUrl)}
                    >
                      {cleanUrl.replace(/^https?:\/\/(www\.)?/, '')}
                    </Text>
                    {trimmedPunct}
                  </React.Fragment>
                );
              }
              return <React.Fragment key={i}>{part}</React.Fragment>;
            })}
          </Text>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 27,
  },
  link: {
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
