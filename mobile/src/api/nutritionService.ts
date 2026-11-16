import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from './config';
import { getImageSource } from './imageRegistry';

export async function fetchNutritionPlans() {
  try {
    // AsyncStorage-dən tokeni oxuyuruq
    const token = await AsyncStorage.getItem('userToken');

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // config.ts-də /api olmadığı üçün /api/nutrition yazırıq
    const response = await fetch(`${API_URL}/api/nutrition`, {
      method: 'GET',
      headers,
    });

    const responseText = await response.text();

    if (responseText.trim().startsWith('<')) {
      console.error('Server HTML error returned instead of JSON for nutrition:', responseText);
      throw new Error('Server JSON əvəzinə HTML səhifəsi qaytardı.');
    }

    const result = JSON.parse(responseText);

    if (!result.success || !result.plans) {
      throw new Error(result.error || 'Beslenme planı yüklənə bilmədi');
    }

    const parsePlan = (planData: any) => ({
      ...planData,
      meals: planData.meals.map((meal: any) => ({
        ...meal,
        image: meal.imageKey ? getImageSource(meal.imageKey) : undefined,
      })),
    });

    return {
      A: parsePlan(result.plans.A),
      B: parsePlan(result.plans.B),
    };
  } catch (error) {
    console.error('fetchNutritionPlans error:', error);
    return null;
  }
}