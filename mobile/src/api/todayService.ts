// mobile/src/api/todayService.ts

const API_URL = 'http://10.0.2.2:3000/api'; // Android Emulator üçün yerli IP

export async function fetchTodayData(token: string, date: string = '2026-11-08') {
  try {
    const response = await fetch(`${API_URL}/today?date=${date}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Server xətası: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Today API Error:', error);
    throw error;
  }
}