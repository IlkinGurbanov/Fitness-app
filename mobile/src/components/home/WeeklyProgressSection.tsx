import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Check, Moon, Fire } from 'phosphor-react-native';
import { colors, alpha, typography, spacing, radii } from '../../theme';
import type { WeeklyProgressData, WeekDayItem } from '../../types/today';

interface WeeklyProgressSectionProps {
  data: WeeklyProgressData;
}

export function WeeklyProgressSection({ data }: WeeklyProgressSectionProps) {
  const renderDayIcon = (status: WeekDayItem['status']) => {
    switch (status) {
      case 'completed':
        return <Check size={16} color={colors.textPrimary} weight="bold" />;
      case 'rest':
      case 'active_rest':
        return <Moon size={16} color={colors.textSecondary} weight="regular" />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Üst Sətr: Başlıq və Streak (Həftə Seri) */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.titleText}>{data.title}</Text>
            <Text style={styles.subtitleText}>{data.subtitle}</Text>
          </View>

          <View style={styles.streakBadge}>
            <Fire size={16} color={colors.brand} weight="fill" />
            <Text style={styles.streakText}>
              <Text style={styles.streakNumber}>{data.streakCount}</Text> hafta seri
            </Text>
          </View>
        </View>

        {/* Günlərin Dairəvi Siyahısı */}
        <View style={styles.daysRow}>
          {data.days.map((item) => {
            const isCompleted = item.status === 'completed';
            const isActiveRest = item.status === 'active_rest';

            return (
              <View key={item.id} style={styles.dayColumn}>
                <View
                  style={[
                    styles.dayCircle,
                    isCompleted && styles.completedCircle,
                    isActiveRest && styles.activeRestCircle,
                  ]}
                >
                  {renderDayIcon(item.status)}
                </View>
                <Text style={styles.dayLabel}>{item.dayLabel}</Text>
              </View>
            );
          })}
        </View>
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
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  titleText: {
    ...typography.cardTitle,
    fontSize: 18,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  subtitleText: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 2,
  },
  streakText: {
    ...typography.caption,
    fontSize: 13.5,
    color: colors.textSecondary,
  },
  streakNumber: {
    fontFamily: typography.cardTitle.fontFamily,
    color: colors.textPrimary,
  },
  daysRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dayColumn: {
    alignItems: 'center',
    gap: 8,
  },
  dayCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedCircle: {
    backgroundColor: colors.brand,
  },
  activeRestCircle: {
    backgroundColor: colors.surface2,
    borderWidth: 1.5,
    borderColor: colors.textPrimary,
  },
  dayLabel: {
    ...typography.caption,
    fontSize: 11.5,
    color: colors.textSecondary,
    fontFamily: typography.cardTitle.fontFamily,
  },
});