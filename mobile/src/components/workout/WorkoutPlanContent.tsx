import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Modal,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { Play, Moon } from "phosphor-react-native";

import {
  colors,
  alpha,
  typography,
  spacing,
  radii,
} from "../../theme";

import { fetchWorkoutPlan } from "../../api/workoutService";

import type {
  WorkoutWeekPlan,
  WorkoutDayDetail,
  WorkoutDayKey,
} from "../../types/workout";

import { ActiveWorkoutScreen } from "../../screens/ActiveWorkoutScreen";
import { MOCK_ACTIVE_EXERCISES } from "../../mock/activeWorkoutMock";
import { WorkoutHeader } from "./WorkoutHeader";

/** To Do ekranının tab-dakı route adı – navigator-dakı adla eyni olmalıdır */
const TODAY_ROUTE_NAME = "Bugun";

interface WorkoutPlanContentProps {
  bottomOffset: number;
}

export function WorkoutPlanContent({
  bottomOffset,
}: WorkoutPlanContentProps) {
  const navigation = useNavigation<any>();
  const [workoutDays, setWorkoutDays] = useState<WorkoutWeekPlan>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedDayKey, setSelectedDayKey] = useState<WorkoutDayKey>("PZT");

  const [isActiveWorkoutOpen, setIsActiveWorkoutOpen] = useState<boolean>(false);

  useEffect(() => {
    async function loadData() {
      try {
        const plan = await fetchWorkoutPlan();
        if (plan && plan.length > 0) {
          setWorkoutDays(plan);
        }
      } catch (error) {
        console.error("Workout load error:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading || workoutDays.length === 0) {
    return (
      <View style={[styles.screenWrapper, styles.center]}>
        <ActivityIndicator size="large" color={colors.brand} />
        <Text style={{ color: colors.textSecondary, marginTop: 12 }}>
          Antrenman yükleniyor ...
        </Text>
      </View>
    );
  }

  const currentData: WorkoutDayDetail =
    workoutDays.find((day) => day.dayKey === selectedDayKey) ?? workoutDays[0]!;

  return (
    <View style={styles.screenWrapper}>
      <WorkoutHeader />

      {/* =================================
          1. MAIN CONTENT
      ================================= */}
      <View style={styles.contentContainer}>
        {/* DAY SELECTOR */}
        <View style={styles.daysSelectorContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.daysScrollContent}
          >
            {workoutDays.map((item) => {
              const isSelected = item.dayKey === selectedDayKey;
              const isRest = item.type === "rest";

              return (
                <TouchableOpacity
                  key={item.dayKey}
                  activeOpacity={0.8}
                  onPress={() => setSelectedDayKey(item.dayKey)}
                  style={[
                    styles.dayTab,
                    isSelected ? styles.dayTabSelected : styles.dayTabUnselected,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayKeyText,
                      isSelected ? styles.dayKeyTextSelected : styles.dayKeyTextUnselected,
                    ]}
                  >
                    {item.dayKey}
                  </Text>

                  {isRest ? (
                    <Moon
                      size={15}
                      color={isSelected ? colors.bg : colors.textSecondary}
                      weight="regular"
                    />
                  ) : (
                    <Text
                      style={[
                        styles.dayNumberText,
                        isSelected ? styles.dayNumberTextSelected : styles.dayNumberTextUnselected,
                      ]}
                    >
                      {item.dayNumber}
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* =================================
            2. SCROLLABLE WORKOUT CONTENT
        ================================= */}
        <ScrollView
          style={styles.mainScrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* WORKOUT HERO */}
          {currentData.type === "workout" ? (
            <View style={styles.workoutCardWrapper}>
              <ImageBackground
                source={currentData.coverImage}
                style={styles.heroImageBg}
                imageStyle={styles.heroImageStyle}
                resizeMode="cover"
              >
                <LinearGradient
                  colors={[
                    alpha(colors.bg, 0.3),
                    "transparent",
                    alpha(colors.bg, 0.92),
                  ]}
                  locations={[0, 0.4, 1]}
                  style={StyleSheet.absoluteFill}
                />

                <View style={styles.badgeRow}>
                  <View style={styles.redDot} />
                  <Text style={styles.badgeText}>{currentData.badgeText}</Text>
                </View>

                <View>
                  <Text style={styles.heroTitle}>{currentData.title}</Text>
                  <Text style={styles.heroSubtitle}>{currentData.subtitle}</Text>
                </View>
              </ImageBackground>
            </View>
          ) : (
            /* REST DAY CARD */
            <View style={styles.restCardWrapper}>
              <LinearGradient
                colors={[alpha(colors.brand, 0.25), colors.surface1]}
                style={styles.restGradientBg}
              >
                <View style={styles.restIconCircle}>
                  <Moon size={24} color={colors.textPrimary} weight="regular" />
                </View>

                <Text style={styles.restDayLabel}>{currentData.dayKey}</Text>
                <Text style={styles.restTitle}>{currentData.restTitle}</Text>
                <Text style={styles.restSubtitle}>{currentData.restSubtitle}</Text>
              </LinearGradient>
            </View>
          )}

          {/* EXERCISE SECTIONS */}
          {currentData.sections.map((section, sIndex) => (
            <View key={sIndex} style={styles.sectionContainer}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionCategoryTitle}>
                  {section.categoryTitle}
                </Text>
                <Text style={styles.sectionCountText}>{section.countText}</Text>
              </View>

              <View style={styles.exercisesList}>
                {section.exercises.map((ex) => (
                  <View key={ex.id} style={styles.exerciseItemCard}>
                    {/* EXERCISE IMAGE */}
                    <View style={styles.exerciseLeft}>
                      {ex.image ? (
                        <Image source={ex.image} style={styles.exerciseThumb} />
                      ) : (
                        <View style={styles.exerciseThumbPlaceholder} />
                      )}

                      <View style={styles.playIconOverlay}>
                        <Play
                          size={12}
                          color={colors.textPrimary}
                          weight="fill"
                        />
                      </View>
                    </View>

                    {/* EXERCISE INFORMATION */}
                    <View style={styles.exerciseInfo}>
                      <Text style={styles.exerciseTitle} numberOfLines={1}>
                        {ex.title}
                      </Text>
                      <Text style={styles.exerciseDetails}>{ex.details}</Text>
                    </View>

                    <Text style={styles.exerciseNumberStr}>{ex.numberStr}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* =================================
          3. FIXED BOTTOM ACTION BUTTON
      ================================= */}
      <View
        style={[styles.stickyButtonContainer, { marginBottom: bottomOffset }]}
      >
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => setIsActiveWorkoutOpen(true)}
          style={[
            styles.actionButton,
            currentData.isRestButton ? styles.whiteButton : styles.redButton,
          ]}
        >
          <Play
            size={18}
            color={currentData.isRestButton ? colors.bg : colors.textPrimary}
            weight="fill"
          />

          <Text
            style={[
              styles.actionButtonText,
              currentData.isRestButton
                ? styles.whiteButtonText
                : styles.redButtonText,
            ]}
          >
            {currentData.buttonText}
          </Text>
        </TouchableOpacity>
      </View>

      {/* =================================
          4. ACTIVE WORKOUT (tam ekran Modal – tab bar-ın üstünü örtür)
      ================================= */}
      <Modal
        visible={isActiveWorkoutOpen}
        animationType="slide"
        presentationStyle="fullScreen"
        statusBarTranslucent
        onRequestClose={() => setIsActiveWorkoutOpen(false)}
      >
        <ActiveWorkoutScreen
          onClose={() => setIsActiveWorkoutOpen(false)}
          onFinish={() => {
            setIsActiveWorkoutOpen(false);
            navigation.navigate(TODAY_ROUTE_NAME);
          }}
          exercises={MOCK_ACTIVE_EXERCISES}
          initialIndex={0}
        />
      </Modal>
    </View>
  );
}

/* =================================
   STYLES
================================= */

const styles = StyleSheet.create({
  screenWrapper: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  contentContainer: {
    flex: 1,
    minHeight: 0,
  },
  daysSelectorContainer: {
    paddingVertical: 8,
    flexShrink: 0,
  },
  daysScrollContent: {
    paddingHorizontal: spacing.screenX,
    gap: 8,
  },
  dayTab: {
    width: 48,
    height: 60,
    borderRadius: radii.cardSm,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  dayTabSelected: {
    backgroundColor: colors.textPrimary,
  },
  dayTabUnselected: {
    backgroundColor: colors.surface1,
  },
  dayKeyText: {
    ...typography.caption,
    fontSize: 11,
    fontFamily: typography.cardTitle.fontFamily,
  },
  dayKeyTextSelected: {
    color: colors.bg,
  },
  dayKeyTextUnselected: {
    color: colors.textSecondary,
  },
  dayNumberText: {
    ...typography.cardTitle,
    fontSize: 15,
    color: colors.bg,
  },
  dayNumberTextSelected: {
    color: colors.bg,
  },
  dayNumberTextUnselected: {
    color: colors.textPrimary,
  },
  mainScrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.screenX,
    paddingTop: 12,
    paddingBottom: 24,
  },
  workoutCardWrapper: {
    width: "100%",
    height: 240,
    borderRadius: radii.cardLg,
    overflow: "hidden",
    backgroundColor: colors.surface2,
    marginBottom: 20,
  },
  heroImageBg: {
    flex: 1,
    justifyContent: "space-between",
    padding: 16,
  },
  heroImageStyle: {
    borderRadius: radii.cardLg,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  redDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.brand,
  },
  badgeText: {
    ...typography.caption,
    fontSize: 11.5,
    color: colors.textSecondary,
    fontFamily: typography.cardTitle.fontFamily,
    letterSpacing: 0.5,
  },
  heroTitle: {
    ...typography.hero,
    fontSize: 36,
    color: colors.textPrimary,
    lineHeight: 40,
    marginBottom: 2,
  },
  heroSubtitle: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
  },
  restCardWrapper: {
    width: "100%",
    borderRadius: radii.cardLg,
    overflow: "hidden",
    backgroundColor: colors.surface1,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: alpha(colors.brand, 0.2),
  },
  restGradientBg: {
    padding: 20,
  },
  restIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: alpha(colors.textPrimary, 0.1),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  restDayLabel: {
    ...typography.caption,
    fontSize: 12,
    color: colors.brand,
    fontFamily: typography.cardTitle.fontFamily,
    marginBottom: 4,
  },
  restTitle: {
    ...typography.hero,
    fontSize: 28,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  restSubtitle: {
    ...typography.caption,
    fontSize: 13.5,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  sectionCategoryTitle: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: typography.cardTitle.fontFamily,
    letterSpacing: 1,
  },
  sectionCountText: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
  },
  exercisesList: {
    gap: 8,
  },
  exerciseItemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface1,
    borderRadius: radii.cardSm,
    padding: 10,
    gap: 12,
  },
  exerciseLeft: {
    position: "relative",
    width: 48,
    height: 48,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: colors.surface2,
  },
  exerciseThumb: {
    width: "100%",
    height: "100%",
  },
  exerciseThumbPlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: colors.surface2,
  },
  playIconOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: alpha(colors.bg, 0.4),
    alignItems: "center",
    justifyContent: "center",
  },
  exerciseInfo: {
    flex: 1,
    gap: 2,
  },
  exerciseTitle: {
    ...typography.cardTitle,
    fontSize: 14.5,
    color: colors.textPrimary,
  },
  exerciseDetails: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
  },
  exerciseNumberStr: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
    fontFamily: typography.cardTitle.fontFamily,
    paddingRight: 4,
  },
  stickyButtonContainer: {
    flexShrink: 0,
    paddingHorizontal: spacing.screenX,
    paddingTop: 10,
    paddingBottom: 10,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: radii.button,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  redButton: {
    backgroundColor: colors.brand,
  },
  whiteButton: {
    backgroundColor: colors.textPrimary,
  },
  actionButtonText: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  redButtonText: {
    color: colors.textPrimary,
  },
  whiteButtonText: {
    color: colors.bg,
  },
});