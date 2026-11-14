import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { colors, sizes } from '../theme';
import { HomeHeader } from '../components/home/HomeHeader';
import { DailyProgress } from '../components/home/DailyProgress';
import { mockCoachMessage, mockDailyQuote, mockRecoveryRecipes, mockTodayData, mockWeeklyProgress, mockWorkoutPreview } from '../mock/today';
import type { RootTabParamList } from '../navigation/types';
import type { PlanItem } from '../types/today';
import { TodayPlanSection } from '../components/home/TodayPlanSection';
import { CheckinCard } from '../components/home/CheckinCard';
import { CoachMessageCard } from '../components/home/CoachMessageCard';
import { WorkoutPreviewCard } from '../components/home/WorkoutPreviewCard';
import { WeeklyProgressSection } from '../components/home/WeeklyProgressSection';
import { DailyQuoteSection } from '../components/home/DailyQuoteSection';
import { RecoveryRecipesSection } from '../components/home/RecoveryRecipesSection';

export function TodayScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<RootTabParamList>>();
  const [waterLiters, setWaterLiters] = useState(
    mockTodayData.targets.waterLiters
  );

  const handleAddWater = () => {
    setWaterLiters((prev) => Number((prev + 0.25).toFixed(2)));
  };

  const handlePlanItemPress = (item: PlanItem, index: number) => {
    if (index === 1) {
      navigation.navigate('Beslenme');
    }
  };

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader
          userName={mockTodayData.user.name}
          day={mockTodayData.day}
        />

        <DailyProgress
          targets={{
            ...mockTodayData.targets,
            waterLiters,
          }}
          onAddWater={handleAddWater}
          onPressMeals={() => navigation.navigate('Beslenme')}
        />

        <TodayPlanSection
          plans={mockTodayData.plans}
          completedCount={1}
          totalCount={4}
          onPressPlanItem={handlePlanItemPress}
          onPressWeeklyPlan={() => {
            // Hələlik boşdur və ya gələcək səhifəyə yönləndirmə
          }}
        />
        <CheckinCard 
          onPress={() => {
            // navigation.navigate('Checkin');
          }} 
        />
        <CoachMessageCard
          data={mockCoachMessage}
          onPressWhatsApp={() => {
            // WhatsApp əlaqə logic-i
          }}
          onPressReply={() => {
            // Yanıtla düyməsi logic-i
          }}
        />
        <WorkoutPreviewCard
          data={mockWorkoutPreview}
          onPress={() => {
            // 2-ci tab olan Antrenman səhifəsinə keçid
            navigation.navigate('Antrenman');
          }}
        />
        <WeeklyProgressSection data={mockWeeklyProgress} />

        <RecoveryRecipesSection
          data={mockRecoveryRecipes}
          onPressSeeAll={() => {
            // "Tümü" düyməsinə klikləmə logic-i
          }}
          onPressRecipe={(recipe) => {
            // Müəyyən bir resept kartına klikləmə logic-i
          }}
        />

        <DailyQuoteSection data={mockDailyQuote} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: sizes.tabBar + 24,
  },
});