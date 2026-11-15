import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet, View, ActivityIndicator, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { colors, sizes } from '../theme';
import { HomeHeader } from '../components/home/HomeHeader';
import { DailyProgress } from '../components/home/DailyProgress';
import type { RootTabParamList } from '../navigation/types';
import type { PlanItem } from '../types/today';
import { TodayPlanSection } from '../components/home/TodayPlanSection';
import { CheckinCard } from '../components/home/CheckinCard';
import { CoachMessageCard } from '../components/home/CoachMessageCard';
import { WorkoutPreviewCard } from '../components/home/WorkoutPreviewCard';
import { WeeklyProgressSection } from '../components/home/WeeklyProgressSection';
import { DailyQuoteSection } from '../components/home/DailyQuoteSection';
import { RecoveryRecipesSection } from '../components/home/RecoveryRecipesSection';

// Yeni yaratdığımız servis və image registry faylları:
import { fetchTodayData } from '../api/todayService';
import { getImageSource } from '../api/imageRegistry';

export function TodayScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<RootTabParamList>>();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [waterLiters, setWaterLiters] = useState<number>(2.5);

  // Komponent açılan kimi backend-dən dataları çəkirik
  useEffect(() => {
    async function loadData() {
      try {
        // QEYD: Postman-dən login olanda aldığın həftəlik/günlük JWT tokeni bura yazmalısan
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YWY5OTc3YjI2YmQxYTM5Y2RiMzI0YjMiLCJyb2xlIjoibWVtYmVyIiwiaWF0IjoxNzk0NzQyMTQ2LCJleHAiOjE3OTUzNDY5NDZ9.DUzDvVVUESH-r7iorQED5vOmEZWpJvLSFu8O94GZ8pA'; 

        const result = await fetchTodayData(token, '2026-11-08');
        setData(result);
        if (result && result.targets) {
          setWaterLiters(result.targets.waterLiters);
        }
      } catch (error) {
        console.error('TodayScreen data loading error:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleAddWater = () => {
    setWaterLiters((prev) => Number((prev + 0.25).toFixed(2)));
  };

  const handlePlanItemPress = (item: PlanItem, index: number) => {
    if (index === 1) {
      navigation.navigate('Beslenme');
    }
  };

  // Əgər hələ də məlumatlar yüklənirsə, loader göstəririk
  if (loading || !data) {
    return (
      <View style={[styles.root, styles.center]}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={{ color: '#888', marginTop: 12 }}>sunucudan bilgiler yukleniyor...</Text>
      </View>
    );
  }

  // Backend-dən gələn string imageKey-ləri mobil şəklinə require() formatına çeviririk:
  const mappedDay = {
    ...data.day,
    coverImage: getImageSource(data.day.coverImageKey),
  };

  const mappedPlans = data.plans.map((p: any) => ({
    ...p,
    image: getImageSource(p.imageKey),
  }));

  const mappedCoachMessage = data.coachMessage ? {
    ...data.coachMessage,
    profileImage: getImageSource(data.coachMessage.profileImageKey),
    waveformImage: getImageSource(data.coachMessage.waveformImageKey),
  } : null;

  const mappedWorkoutPreview = {
    ...data.workoutPreview,
    coverImage: getImageSource(data.workoutPreview.coverImageKey),
  };

  const mappedRecoveryRecipes = {
    ...data.recoveryRecipes,
    recipes: data.recoveryRecipes.recipes.map((r: any) => ({
      ...r,
      image: getImageSource(r.imageKey),
    })),
  };

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader
          userName={data.user.name}
          day={mappedDay}
        />

        <DailyProgress
          targets={{
            ...data.targets,
            waterLiters,
          }}
          onAddWater={handleAddWater}
          onPressMeals={() => navigation.navigate('Beslenme')}
        />

        <TodayPlanSection
          plans={mappedPlans}
          completedCount={mappedPlans.filter((p: any) => p.isCompleted).length}
          totalCount={mappedPlans.length}
          onPressPlanItem={handlePlanItemPress}
          onPressWeeklyPlan={() => {}}
        />

        <CheckinCard 
          onPress={() => {}} 
        />

        {mappedCoachMessage && (
          <CoachMessageCard
            data={mappedCoachMessage}
            onPressWhatsApp={() => {}}
            onPressReply={() => {}}
          />
        )}

        <WorkoutPreviewCard
          data={mappedWorkoutPreview}
          onPress={() => {
            navigation.navigate('Antrenman');
          }}
        />

        <WeeklyProgressSection data={data.weeklyProgress} />

        <RecoveryRecipesSection
          data={mappedRecoveryRecipes}
          onPressSeeAll={() => {}}
          onPressRecipe={(recipe) => {}}
        />

        {data.dailyQuote && (
          <DailyQuoteSection data={data.dailyQuote} />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: sizes.tabBar + 24,
  },
});