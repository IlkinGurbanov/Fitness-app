import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from './config';

export async function loginUser(email: string, password: string) {
  try {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const responseText = await response.text();

    if (responseText.trim().startsWith('<')) {
      throw new Error('Server JSON əvəzinə HTML xəta səhifəsi qaytardı.');
    }

    const result = JSON.parse(responseText);

    if (!response.ok) {
      throw new Error(result.error?.message || 'Giriş uğursuz oldu');
    }

    if (result.token) {
      // Tokeni AsyncStorage-ə təhlükəsiz şəkildə yazırıq
      await AsyncStorage.setItem('userToken', result.token);
    }

    return result;
  } catch (error: any) {
    console.error('Login error:', error);
    throw error;
  }
}

// Çıxış (Logout) üçün köməkçi funksiya
export async function logoutUser() {
  await AsyncStorage.removeItem('userToken');
}