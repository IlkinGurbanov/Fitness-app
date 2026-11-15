import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/models/User';
import { DailyLog } from '@/models/DailyLog';
import { CoachNote } from '@/models/CoachNote';
import { Quote } from '@/models/Quote';
import { Recipe } from '@/models/Recipe';
import bcrypt from 'bcryptjs';

export async function POST() {
  try {
    await connectDB();

    // Mövcud dataları təmizləyirik
    await User.deleteMany({});
    await DailyLog.deleteMany({});
    await CoachNote.deleteMany({});
    await Quote.deleteMany({});
    await Recipe.deleteMany({});

    // 1. Admin / Koç (Salim Meriç)
    const coachPassword = await bcrypt.hash('Filozof123', 10);
    const coach = await User.create({
      name: 'Salim Meriç',
      email: 'salim@kaslifilozof.com',
      passwordHash: coachPassword,
      role: 'admin',
      photoKey: 'imgimg',
    });

    // 2. Member (Mertkan)
    const memberPassword = await bcrypt.hash('mertkan123', 10);
    const member = await User.create({
      name: 'Mertkan',
      email: 'mertkan@example.com',
      passwordHash: memberPassword,
      role: 'member',
      coachId: coach._id,
      targets: {
        waterLiters: 2.5,
        waterTargetLiters: 4,
        steps: 8240,
        stepsTarget: 8000,
        mealsTarget: 5,
        kcal: 2241,
        proteinG: 168,
        carbG: 227,
        fatG: 68,
      },
    });

    // 3. Daily Log
    await DailyLog.create({
      userId: member._id,
      date: '2026-11-08',
      waterLiters: 2.5,
      steps: 8240,
      burnedKcal: 320,
      selectedPlan: 'A',
      completedMealIds: [],
      completedRecommendationIds: ['3'],
    });

    // 4. Coach Note
    await CoachNote.create({
      userId: member._id,
      coachId: coach._id,
      kind: 'daily_message',
      text: "Kilo düşüşün istikrarlı, eline sağlık. Bugün dinlen ama proteinini 170 g'ın altına düşürme; yarın Push'ta göğüs ağırlıklarını 2,5 kg artırıyoruz.",
      voiceDurationSec: 32,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    });

    // 5. Quote
    await Quote.create({
      quote: 'Zorluklar zihni güçlendirir, tıpkı emeğin bedeni güçlendirdiği gibi.',
      author: 'Seneca',
      category: 'Günün sözü',
    });

    // 6. Recipes
    await Recipe.insertMany([
      { title: 'Fırında somon', badge: 'AKŞAM', imageKey: 'eat-1' },
      { title: 'Muzlu yulaf kasesi', badge: 'KAHVALTI', imageKey: 'eat-2' },
      { title: 'Izgara tavuk pilav', badge: 'ÖĞLE', imageKey: 'eat-3' },
      { title: 'Muz ve kuruyemiş', badge: 'ARA ÖĞÜN', imageKey: 'eat-4' },
    ]);

    return NextResponse.json({ success: true, message: 'Baza uğurla dolduruldu!' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}