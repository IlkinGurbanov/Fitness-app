import { NextResponse } from 'next/server';
import {connectDB} from '@/lib/db';
import NutritionPlan from '@/models/NutritionPlan';
import {User} from '@/models/User';

const seedPlans = {
  A: {
    planType: 'A',
    overview: {
      yenen: 1740,
      kalan: 492,
      totalGoal: 2241,
      yakilan: 320,
      protein: { current: 134, total: 168 },
      carb: { current: 171, total: 227 },
      fat: { current: 55, total: 68 },
    },
    coachNote: {
      title: "Salim'den not",
      time: 'bugün 09:10',
      message: 'Dinlenme günü, karbonhidrat planın biraz daha düşük. Proteini 168 g’a tamamla; akşam yemeğindeki tavuk bunu kapatıyor.',
    },
    meals: [
      { id: 'm1', title: 'Kahvaltı', time: '09:00', description: 'Omlet, tam buğday ekmeği', calories: 750, isCompleted: true, imageKey: 'eat-1' },
      { id: 'm2', title: 'Öğle yemeği', time: '13:00', description: 'Fırınlanmış tavuk, sebze', calories: 743, isCompleted: true, imageKey: 'eat-2' },
      { id: 'm3', title: 'Ara öğün 1', time: '16:30', description: 'Pirinç patlağı, fıstık ezmesi', calories: 256, isCompleted: true, imageKey: 'eat-3' },
      { id: 'm4', title: 'Akşam yemeği', time: '20:00', description: 'Tavuk salatası', calories: 492, isCompleted: false, imageKey: 'eat-4' },
      { id: 'm5', title: 'Takviyeler', time: '', description: '1 kapsül omega 3, tok karnına', calories: 0, isCompleted: true, isSupplement: true },
      { id: 'm6', title: 'Takviye gıda', time: '', description: 'Pirinç kreması, protein tozu', calories: 0, isCompleted: false, isSupplement: true },
    ],
    planNotesText: 'Plan A ve Plan B aynı kalori ve makroyu verir; gün içinde birini seç. Antrenman sonrası öğünü 45 dakika içinde tamamla.',
  },
  B: {
    planType: 'B',
    overview: {
      yenen: 1740,
      kalan: 501,
      totalGoal: 2241,
      yakilan: 320,
      protein: { current: 129, total: 168 },
      carb: { current: 180, total: 227 },
      fat: { current: 52, total: 68 },
    },
    coachNote: {
      title: "Salim'den not",
      time: 'bugün 09:10',
      message: 'Dinlenme günü, karbonhidrat planın biraz daha düşük. Proteini 168 g’a tamamla; akşam yemeğindeki tavuk bunu kapatıyor.',
    },
    meals: [
      { id: 'mb1', title: 'Kahvaltı', time: '09:00', description: 'Muzlu yulaf, whey, ceviz', calories: 690, isCompleted: true, imageKey: 'eat-3' },
      { id: 'mb2', title: 'Öğle yemeği', time: '13:00', description: 'Fırında somon, patates', calories: 760, isCompleted: true, imageKey: 'eat-4' },
      { id: 'mb3', title: 'Ara öğün 1', time: '16:30', description: 'Muz ve kuruyemiş', calories: 290, isCompleted: true, imageKey: 'eat-1' },
      { id: 'mb4', title: 'Akşam yemeği', time: '20:00', description: 'Izgara tavuk, pilav', calories: 501, isCompleted: false, imageKey: 'eat-2' },
      { id: 'mb5', title: 'Takviyeler', time: '', description: '1 kapsül omega 3, tok karnına', calories: 0, isCompleted: true, isSupplement: true },
      { id: 'mb6', title: 'Takviye gıda', time: '', description: 'Pirinç kreması, protein tozu', calories: 0, isCompleted: false, isSupplement: true },
    ],
    planNotesText: 'Plan A ve Plan B aynı kalori ve makroyu verir; gün içinde birini seç. Antrenman sonrası öğünü 45 dakika içinde tamamla.',
  },
};

export async function POST(request: Request) {
  try {
    await connectDB();

    let userId: string | null = null;
    try {
      const body = await request.json();
      if (body.userId) userId = body.userId;
    } catch {}

    if (!userId) {
      const user = await User.findOne({});
      if (!user) {
        return NextResponse.json({ success: false, error: 'İstifadəçi tapılmadı' }, { status: 404 });
      }
      userId = user._id.toString();
    }

    await NutritionPlan.deleteMany({ userId });

    const plan = await NutritionPlan.create({
      userId,
      plans: seedPlans,
    });

    return NextResponse.json({
      success: true,
      message: 'Beslenme planları MongoDB-yə uğurla yükləndi!',
      data: plan,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}