import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Quotes } from 'phosphor-react-native'; // Və ya uyğun sitat ikonu
import { colors, typography, spacing, radii } from '../../theme';
import type { DailyQuoteData } from '../../types/today';

interface DailyQuoteSectionProps {
  data: DailyQuoteData;
}

export function DailyQuoteSection({ data }: DailyQuoteSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Qırmızı Sitat İkonu */}
        <View style={styles.iconWrapper}>
          <Quotes size={24} color={colors.brand} weight="fill" />
        </View>

        {/* Sitat Mətni */}
        <Text style={styles.quoteText}>{data.quote}</Text>

        {/* Müəllif və Kateqoriya */}
        <Text style={styles.authorText}>
          {data.author} · {data.category}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.screenX,
    marginTop: 16,
  },
  card: {
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 20,
  },
  iconWrapper: {
    marginBottom: 12,
  },
  quoteText: {
    ...typography.cardTitle,
    fontSize: 18,
    color: colors.textPrimary,
    lineHeight: 26,
    marginBottom: 14,
  },
  authorText: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
  },
});