import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Drop, Plus, Check, ForkKnife } from 'phosphor-react-native';
import { colors, typography, spacing, radii, trUpper } from '../../theme';
import { ProgressRing } from '../ui/ProgressRing';
import { formatDecimalTR, formatNumberTR } from '../../utils/format';
import type { DailyTargets } from '../../types/today';

interface DailyProgressProps {
  targets: DailyTargets;
  onAddWater: () => void;
  onPressMeals?: () => void;
}

export function DailyProgress({
  targets,
  onAddWater,
  onPressMeals,
}: DailyProgressProps) {
  const waterProgress = targets.waterLiters / targets.waterTargetLiters;
  const stepsProgress = targets.steps / targets.stepsTarget;
  const mealsProgress = targets.mealsCompleted / targets.mealsTarget;

  const isWaterDone = waterProgress >= 1;
  const isStepsDone = stepsProgress >= 1;
  const isMealsDone = mealsProgress >= 1;

  const completedCount = [isWaterDone, isStepsDone, isMealsDone].filter(
    Boolean
  ).length;

  return (
    <View style={styles.container}>
      {/* Bölmə Başlığı */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionLabel}>
          {trUpper('Bugünkü ilerleme')}
        </Text>
        <Text style={styles.completedCounter}>
          {completedCount}/3 hedef tamam
        </Text>
      </View>

      {/* 3 İrəliləmə Kartı */}
      <View style={styles.cardsRow}>
        {/* 1. SU KARTI */}
        <View style={styles.card}>
          <View style={styles.cardTopRow}>
            <ProgressRing
              progress={waterProgress}
              activeColor={isWaterDone ? colors.brand : colors.textPrimary}
            >
              <Drop
                size={20}
                color={colors.textPrimary}
                weight="regular"
              />
            </ProgressRing>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onAddWater}
              accessibilityRole="button"
              accessibilityLabel="Su ekle"
              style={styles.addWaterBtn}
            >
              <Plus size={16} color={colors.bg} weight="bold" />
            </TouchableOpacity>
          </View>

          <View style={styles.cardBottom}>
            <View style={styles.valueRow}>
              <Text style={styles.mainValue}>
                {formatDecimalTR(targets.waterLiters)}
              </Text>
              <Text style={styles.subValue}>
                /{formatDecimalTR(targets.waterTargetLiters)} L
              </Text>
            </View>
            <Text style={styles.metricLabel}>Su</Text>
          </View>
        </View>

        {/* 2. ADIM KARTI */}
        <View style={styles.card}>
          <View style={styles.cardTopRow}>
            <ProgressRing
              progress={stepsProgress}
              activeColor={isStepsDone ? colors.brand : colors.textPrimary}
            >
              <Check
                size={20}
                color={colors.textPrimary}
                weight="bold"
              />
            </ProgressRing>
          </View>

          <View style={styles.cardBottom}>
            <View style={styles.valueRow}>
              <Text style={styles.mainValue}>
                {formatNumberTR(targets.steps)}
              </Text>
              <Text style={styles.subValue}>
                {formatNumberTR(targets.stepsTarget)}
              </Text>
            </View>
            <Text style={styles.metricLabel}>Adım</Text>
          </View>
        </View>

        {/* 3. ÖĞÜN KARTI */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onPressMeals}
          style={styles.card}
        >
          <View style={styles.cardTopRow}>
            <ProgressRing
              progress={mealsProgress}
              activeColor={isMealsDone ? colors.brand : colors.textPrimary}
            >
              <ForkKnife
                size={20}
                color={colors.textPrimary}
                weight="regular"
              />
            </ProgressRing>
          </View>

          <View style={styles.cardBottom}>
            <View style={styles.valueRow}>
              <Text style={styles.mainValue}>{targets.mealsCompleted}</Text>
              <Text style={styles.subValue}>/{targets.mealsTarget}</Text>
            </View>
            <Text style={styles.metricLabel}>Öğün</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.screenX,
    marginTop: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionLabel: {
    ...typography.label,
    color: colors.textSecondary,
  },
  completedCounter: {
    ...typography.caption,
    fontFamily: typography.cardTitle.fontFamily,
    color: colors.textPrimary,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  card: {
    flex: 1,
    backgroundColor: colors.surface1,
    borderRadius: radii.cardSm,
    padding: 12,
    minHeight: 136,
    justifyContent: 'space-between',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  addWaterBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBottom: {
    marginTop: 14,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'nowrap',
  },
  mainValue: {
    fontFamily: typography.h2.fontFamily,
    fontSize: 20,
    letterSpacing: -0.5,
    color: colors.textPrimary,
  },
  subValue: {
    ...typography.caption,
    fontSize: 11.5,
    color: colors.textMuted,
    marginLeft: 1,
  },
  metricLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
});