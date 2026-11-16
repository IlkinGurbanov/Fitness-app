import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from './config';
import { getImageSource } from './imageRegistry';
import type {
  WorkoutWeekPlan,
  WorkoutDayDetailDTO,
  WorkoutDayDetail,
} from '../types/workout';

export async function fetchWorkoutPlan(): Promise<WorkoutWeekPlan | null> {
  try {
    // AsyncStorage-dən ən son tokeni oxuyuruq
    const token = await AsyncStorage.getItem('userToken');

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // config.ts-də /api olmadığı üçün /api/workout yazırıq
    const response = await fetch(`${API_URL}/api/workout`, {
      method: 'GET',
      headers,
    });

    const responseText = await response.text();
    if (responseText.trim().startsWith('<')) {
      throw new Error('Server JSON əvəzinə HTML səhifəsi qaytardı.');
    }

    const result = JSON.parse(responseText);

    if (!result.success || !Array.isArray(result.days)) {
      throw new Error(result.error || 'Yükləmə xətası');
    }

    const mappedPlan: WorkoutWeekPlan = result.days.map(
      (day: WorkoutDayDetailDTO): WorkoutDayDetail => ({
        dayKey: day.dayKey,
        dayNumber: day.dayNumber,
        type: day.type,
        badgeText: day.badgeText,
        title: day.title,
        subtitle: day.subtitle,
        coverImage: day.coverImageKey ? getImageSource(day.coverImageKey) : undefined,
        restTitle: day.restTitle,
        restSubtitle: day.restSubtitle,
        buttonText: day.buttonText,
        isRestButton: day.isRestButton,
        sections: day.sections.map((section) => ({
          categoryTitle: section.categoryTitle,
          countText: section.countText,
          exercises: section.exercises.map((ex) => ({
            id: ex.id,
            numberStr: ex.numberStr,
            title: ex.title,
            details: ex.details,
            image: ex.imageKey ? getImageSource(ex.imageKey) : undefined,
          })),
        })),
      })
    );

    return mappedPlan;
  } catch (error) {
    console.error('fetchWorkoutPlan error:', error);
    return null;
  }
}