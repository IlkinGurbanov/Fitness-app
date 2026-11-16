import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from './config';

export async function fetchTodayData(date: string = '2026-11-08') {
  try {
    // AsyncStorage-dən tokeni oxuyuruq
    const token = await AsyncStorage.getItem('userToken');

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // config.ts-də /api olmadığı üçün /api/today yazırıq
    const response = await fetch(`${API_URL}/api/today?date=${date}`, {
      method: 'GET',
      headers,
    });

    const responseText = await response.text();
    if (responseText.trim().startsWith('<')) {
      throw new Error('Server JSON əvəzinə HTML səhifəsi qaytardı.');
    }

    const data = JSON.parse(responseText);
    return data;
  } catch (error) {
    console.error('Today API Error:', error);
    throw error;
  }
}