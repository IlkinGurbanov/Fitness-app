import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import {
  CaretLeft,
  CaretRight,
  Check,
  ShoppingCart,
  User,
  Pill,
  BowlFood,
  FileText,
} from 'phosphor-react-native';

import { colors, alpha, typography, spacing, radii } from '../../theme';
import { mockNutritionPlans } from '../../mock/nutritionData';
import type { NutritionPlanType } from '../../types/nutrition';

const COACH_AVATAR = require('../../../assets/imgimg.jpg');

function CalorieGauge({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const width = 150;
  const height = 82;
  const strokeWidth = 15;

  const cx = width / 2;
  const cy = height - 2;
  const radius = 67;

  const startX = cx - radius;
  const startY = cy;
  const endX = cx + radius;
  const endY = cy;

  const arcLength = Math.PI * radius;

  const progress = Math.min(Math.max(current / total, 0), 1);

  const progressLength = arcLength * progress;

  const path = `
    M ${startX} ${startY}
    A ${radius} ${radius} 0 0 1 ${endX} ${endY}
  `;

  return (
    <View style={styles.gauge}>
      <Svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
      >
        {/* Boş / boz hissə */}
        <Path
          d={path}
          fill="none"
          stroke={alpha(colors.textPrimary, 0.22)}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Dolmuş / ağ hissə */}
        <Path
          d={path}
          fill="none"
          stroke={colors.textPrimary}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${progressLength} ${arcLength}`}
          strokeDashoffset={0}
        />
      </Svg>

      <View style={styles.gaugeContent}>
        <Text style={styles.ringSubLabel}>Kalan</Text>

        <Text style={styles.ringMainNumber}>
          {current}
        </Text>

        <Text style={styles.ringGoalText}>
          / {total} kcal
        </Text>
      </View>
    </View>
  );
}

export function NutritionScreenContent() {
  const [activePlan, setActivePlan] =
    useState<NutritionPlanType>('A');

  const [planData, setPlanData] = useState(
    mockNutritionPlans.A
  );

  const handleSelectPlan = (plan: NutritionPlanType) => {
    setActivePlan(plan);
    setPlanData(mockNutritionPlans[plan]);
  };

  const toggleMealCompletion = (mealId: string) => {
    const updatedMeals = planData.meals.map((meal) => {
      if (meal.id === mealId) {
        return {
          ...meal,
          isCompleted: !meal.isCompleted,
        };
      }

      return meal;
    });

    setPlanData({
      ...planData,
      meals: updatedMeals,
    });
  };

  /*
   * Screenshot-dakı "4/5 öğün" görünüşünə uyğun:
   * Son "Takviye gıda" item-i sayğaca daxil edilmir.
   * İlk 5 item əsas gündəlik plan item-ləridir.
   */
  const countedMeals = planData.meals.slice(0, 5);

  const completedCount = countedMeals.filter(
    (meal) => meal.isCompleted
  ).length;

  const totalMealCount = countedMeals.length;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <LinearGradient
        colors={[
          alpha(colors.brand, 0.5),
          colors.bg,
        ]}
        style={styles.headerGradient}
      >
        {/* TOP BAR */}
        <View style={styles.topBar}>
          <View style={styles.planSwitchContainer}>
            <TouchableOpacity
              onPress={() => handleSelectPlan('A')}
              style={[
                styles.planTab,
                activePlan === 'A' &&
                  styles.planTabActive,
              ]}
            >
              <Text
                style={[
                  styles.planTabText,
                  activePlan === 'A' &&
                    styles.planTabTextActive,
                ]}
              >
                A
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSelectPlan('B')}
              style={[
                styles.planTab,
                activePlan === 'B' &&
                  styles.planTabActive,
              ]}
            >
              <Text
                style={[
                  styles.planTabText,
                  activePlan === 'B' &&
                    styles.planTabTextActive,
                ]}
              >
                B
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.headerTitle}>
            BESLENME PLANIN
          </Text>

          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconButton}>
              <ShoppingCart
                size={18}
                color={colors.textPrimary}
                weight="regular"
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconButton}>
              <User
                size={18}
                color={colors.textPrimary}
                weight="regular"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* DATE NAVIGATION */}
        <View style={styles.dateNavRow}>
          <TouchableOpacity
            style={[
              styles.dateArrowButton,
              styles.dateArrowLeft,
            ]}
          >
            <CaretLeft
              size={18}
              color={colors.textPrimary}
              weight="bold"
            />
          </TouchableOpacity>

          <View style={styles.dateCenter}>
            <Text style={styles.dateText}>
              BUGÜN, 8 KASIM
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.dateArrowButton,
              styles.dateArrowRight,
            ]}
          >
            <CaretRight
              size={18}
              color={colors.textPrimary}
              weight="bold"
            />
          </TouchableOpacity>
        </View>

        {/* CALORIE GAUGE */}
        <View style={styles.ringContainer}>
          <CalorieGauge
            current={planData.overview.kalan}
            total={planData.overview.totalGoal}
          />

          {/* LEFT STAT */}
          <View style={styles.sideStatsLeft}>
            <Text style={styles.sideLabel}>
              Yenen
            </Text>

            <Text style={styles.sideValue}>
              {planData.overview.yenen}
            </Text>
          </View>

          {/* RIGHT STAT */}
          <View style={styles.sideStatsRight}>
            <Text style={styles.sideLabel}>
              Yakılan
            </Text>

            <Text style={styles.sideValue}>
              {planData.overview.yakilan}
            </Text>
          </View>
        </View>

        {/* MACROS */}
        <View style={styles.macrosRow}>
          <View style={styles.macroCard}>
            <Text style={styles.macroTitle}>
              Protein
            </Text>

            <Text style={styles.macroValue}>
              {planData.overview.protein.current}
              <Text style={styles.macroTotal}>
                /{planData.overview.protein.total} g
              </Text>
            </Text>

            <View style={styles.macroBarBg}>
              <View
                style={[
                  styles.macroBarFill,
                  {
                    width: `${Math.min(
                      (planData.overview.protein.current /
                        planData.overview.protein.total) *
                        100,
                      100
                    )}%`,
                    backgroundColor: colors.brand,
                  },
                ]}
              />
            </View>
          </View>

          <View style={styles.macroCard}>
            <Text style={styles.macroTitle}>
              Karbonhidrat
            </Text>

            <Text style={styles.macroValue}>
              {planData.overview.carb.current}
              <Text style={styles.macroTotal}>
                /{planData.overview.carb.total} g
              </Text>
            </Text>

            <View style={styles.macroBarBg}>
              <View
                style={[
                  styles.macroBarFill,
                  {
                    width: `${Math.min(
                      (planData.overview.carb.current /
                        planData.overview.carb.total) *
                        100,
                      100
                    )}%`,
                    backgroundColor: '#E5A93B',
                  },
                ]}
              />
            </View>
          </View>

          <View style={styles.macroCard}>
            <Text style={styles.macroTitle}>
              Yağ
            </Text>

            <Text style={styles.macroValue}>
              {planData.overview.fat.current}
              <Text style={styles.macroTotal}>
                /{planData.overview.fat.total} g
              </Text>
            </Text>

            <View style={styles.macroBarBg}>
              <View
                style={[
                  styles.macroBarFill,
                  {
                    width: `${Math.min(
                      (planData.overview.fat.current /
                        planData.overview.fat.total) *
                        100,
                      100
                    )}%`,
                    backgroundColor: '#4A90E2',
                  },
                ]}
              />
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* CONTENT */}
      <View style={styles.contentBody}>
        {/* SALIM'DEN NOT */}
        <View style={styles.coachNoteCard}>
          <View style={styles.coachHeaderRow}>
            <Image
              source={COACH_AVATAR}
              style={styles.coachAvatar}
            />

            <View style={styles.coachTitleGroup}>
              <Text style={styles.coachName}>
                {planData.coachNote.title}
              </Text>

              <Text style={styles.coachTime}>
                {planData.coachNote.time}
              </Text>
            </View>
          </View>

          <Text style={styles.coachMessage}>
            {planData.coachNote.message}
          </Text>
        </View>

        {/* MEALS HEADER */}
        <View style={styles.mealsHeaderRow}>
          <Text style={styles.mealsHeaderTitle}>
            ÖĞÜNLER · PLAN {activePlan}
          </Text>

          <Text style={styles.mealsCountText}>
            {completedCount}/{totalMealCount} öğün
          </Text>
        </View>

        {/* MEALS */}
        <View style={styles.mealsList}>
          {planData.meals.map((meal) => (
            <View
              key={meal.id}
              style={styles.mealCard}
            >
              <View style={styles.mealLeftContent}>
                {meal.image ? (
                  <Image
                    source={meal.image}
                    style={styles.mealThumb}
                  />
                ) : (
                  <View
                    style={styles.mealIconPlaceholder}
                  >
                    {meal.title.includes('Takviye') ? (
                      <Pill
                        size={18}
                        color={colors.textSecondary}
                        weight="regular"
                      />
                    ) : (
                      <BowlFood
                        size={18}
                        color={colors.textSecondary}
                        weight="regular"
                      />
                    )}
                  </View>
                )}

                <View style={styles.mealInfo}>
                  <View style={styles.mealTitleRow}>
                    <Text style={styles.mealTitle}>
                      {meal.title}
                    </Text>

                    {meal.time ? (
                      <Text style={styles.mealTime}>
                        {meal.time}
                      </Text>
                    ) : null}
                  </View>

                  <Text
                    style={styles.mealDesc}
                    numberOfLines={1}
                  >
                    {meal.description}
                  </Text>
                </View>
              </View>

              <View style={styles.mealRightContent}>
                {meal.calories > 0 && (
                  <Text style={styles.mealCalories}>
                    {meal.calories}{' '}
                    <Text style={styles.kcalText}>
                      kcal
                    </Text>
                  </Text>
                )}

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() =>
                    toggleMealCompletion(meal.id)
                  }
                  style={[
                    styles.checkboxBase,
                    meal.isCompleted
                      ? styles.checkboxChecked
                      : styles.checkboxUnchecked,
                  ]}
                >
                  {meal.isCompleted && (
                    <Check
                      size={14}
                      color={colors.textPrimary}
                      weight="bold"
                    />
                  )}
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* PLAN NOTLARI */}
        <View style={styles.planNotesCard}>
          <View style={styles.planNotesHeader}>
            <FileText
              size={18}
              color={colors.brand}
              weight="fill"
            />

            <Text style={styles.planNotesTitle}>
              Plan notları
            </Text>
          </View>

          <Text style={styles.planNotesBody}>
            {planData.planNotesText}
          </Text>
        </View>
      </View>

      <View style={{ height: 120 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  headerGradient: {
    paddingTop: 45,
    paddingHorizontal: spacing.screenX,
    paddingBottom: 24,
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  planSwitchContainer: {
    flexDirection: 'row',
    backgroundColor: alpha(
      colors.textPrimary,
      0.1
    ),
    borderRadius: radii.button,
    padding: 2,
  },

  planTab: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  planTabActive: {
    backgroundColor: colors.textPrimary,
  },

  planTabText: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily:
      typography.cardTitle.fontFamily,
  },

  planTabTextActive: {
    color: colors.bg,
  },

  headerTitle: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textPrimary,
    fontFamily:
      typography.cardTitle.fontFamily,
    letterSpacing: 1.5,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  iconButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: alpha(
      colors.textPrimary,
      0.1
    ),
    alignItems: 'center',
    justifyContent: 'center',
  },

  /*
   * Tarix artıq oxlara yapışmır.
   * Oxlar solda/sağda ayrıca dayanır.
   */
  dateNavRow: {
    height: 34,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  dateCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  dateText: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textPrimary,
    fontFamily:
      typography.cardTitle.fontFamily,
    letterSpacing: 0.5,
  },

  dateArrowButton: {
    position: 'absolute',
    top: 1,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: alpha(
      colors.textPrimary,
      0.08
    ),
    alignItems: 'center',
    justifyContent: 'center',
  },

  dateArrowLeft: {
    left: 4,
  },

  dateArrowRight: {
    right: 4,
  },

  ringContainer: {
    height: 140,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  gauge: {
    width: 150,
    height: 84,
    position: 'absolute',
    top: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  gaugeContent: {
    position: 'absolute',
    top: 34,
    left: 0,
    right: 0,
    alignItems: 'center',
  },

  ringSubLabel: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
  },

  ringMainNumber: {
    ...typography.hero,
    fontSize: 44,
    color: colors.textPrimary,
    lineHeight: 48,
  },

  ringGoalText: {
    ...typography.caption,
    fontSize: 11.5,
    color: colors.textSecondary,
  },

  sideStatsLeft: {
    position: 'absolute',
    left: 12,
    bottom: 18,
    alignItems: 'flex-start',
  },

  sideStatsRight: {
    position: 'absolute',
    right: 12,
    bottom: 18,
    alignItems: 'flex-end',
  },

  sideLabel: {
    ...typography.caption,
    fontSize: 11.5,
    color: colors.textSecondary,
  },

  sideValue: {
    ...typography.cardTitle,
    fontSize: 18,
    color: colors.textPrimary,
  },

  macrosRow: {
    flexDirection: 'row',
    gap: 10,
  },

  macroCard: {
    flex: 1,
    backgroundColor: colors.surface1,
    borderRadius: radii.cardSm,
    padding: 10,
    gap: 4,
  },

  macroTitle: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textSecondary,
  },

  macroValue: {
    ...typography.cardTitle,
    fontSize: 14,
    color: colors.textPrimary,
  },

  macroTotal: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: 'normal',
  },

  macroBarBg: {
    width: '100%',
    height: 3,
    backgroundColor: colors.surface2,
    borderRadius: 1.5,
    marginTop: 4,
    overflow: 'hidden',
  },

  macroBarFill: {
    height: '100%',
    borderRadius: 1.5,
  },

  contentBody: {
    paddingHorizontal: spacing.screenX,
    paddingTop: 16,
    gap: 16,
  },

  coachNoteCard: {
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 16,
    gap: 10,
  },

  coachHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  /*
   * Artıq User icon yox,
   * assets/imgimg.jpg istifadə olunur.
   */
  coachAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },

  coachTitleGroup: {
    flex: 1,
  },

  coachName: {
    ...typography.cardTitle,
    fontSize: 14,
    color: colors.textPrimary,
  },

  coachTime: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textSecondary,
  },

  coachMessage: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  mealsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },

  mealsHeaderTitle: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily:
      typography.cardTitle.fontFamily,
    letterSpacing: 1,
  },

  mealsCountText: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
  },

  mealsList: {
    gap: 8,
  },

  mealCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface1,
    borderRadius: radii.cardSm,
    padding: 10,
    gap: 12,
  },

  mealLeftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },

  mealThumb: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },

  mealIconPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  mealInfo: {
    flex: 1,
    gap: 2,
  },

  mealTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  mealTitle: {
    ...typography.cardTitle,
    fontSize: 14,
    color: colors.textPrimary,
  },

  mealTime: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textSecondary,
  },

  mealDesc: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
  },

  mealRightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  mealCalories: {
    ...typography.cardTitle,
    fontSize: 13.5,
    color: colors.textPrimary,
    textAlign: 'right',
  },

  kcalText: {
    fontSize: 10,
    color: colors.textSecondary,
    fontWeight: 'normal',
  },

  checkboxBase: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },

  checkboxChecked: {
    backgroundColor: colors.textPrimary,
    borderColor: colors.textPrimary,
  },

  checkboxUnchecked: {
    backgroundColor: 'transparent',
    borderColor: colors.textSecondary,
  },

  planNotesCard: {
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 16,
    gap: 8,
  },

  planNotesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  planNotesTitle: {
    ...typography.cardTitle,
    fontSize: 14,
    color: colors.textPrimary,
  },

  /*
   * Screenshot-dakı 3 sətrə daha yaxın görünüş.
   */
  planNotesBody: {
    ...typography.caption,
    fontSize: 13.5,
    color: colors.textSecondary,
    lineHeight: 19,
  },
});