import { NextResponse, NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/models/User';
import { DailyLog } from '@/models/DailyLog';
import { CoachNote } from '@/models/CoachNote';
import { Quote } from '@/models/Quote';
import { Recipe } from '@/models/Recipe';
import jwt from 'jsonwebtoken';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    // 1. Token yoxlaması
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: { code: 'UNAUTHORIZED', message: 'Token tapılmadı' } },
        { status: 401 }
      );
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'fallback_secret'
    ) as { sub: string };

    const user = await User.findById(decoded.sub).populate('coachId');
    if (!user) {
      return NextResponse.json(
        { error: { code: 'NOT_FOUND', message: 'İstifadəçi tapılmadı' } },
        { status: 404 }
      );
    }

    const url = new URL(req.url);
    const dateQuery = url.searchParams.get('date') || '2026-11-08';

    // 2. Günlük qeydləri və digər məlumatları çəkirik
    let dailyLog = await DailyLog.findOne({ userId: user._id, date: dateQuery });
    if (!dailyLog) {
      dailyLog = await DailyLog.create({ userId: user._id, date: dateQuery });
    }

    const coachNote = await CoachNote.findOne({ userId: user._id, kind: 'daily_message' }).sort({ createdAt: -1 });
    const quote = await Quote.findOne();
    const recipes = await Recipe.find();

    // 3. Mock dataya tam uyğun DTO strukturu
    const responseData = {
      date: dateQuery,
      user: {
        name: user.name,
        coachName: (user.coachId as any)?.name || 'Salim Meriç',
      },
      day: {
        dateLabel: 'Pazar, 8 Kasım',
        type: 'dinlenme',
        subtitle: 'Toparlanmaya da yer aç.',
        tomorrowHighlight: 'Yarın Push.',
        coverImageKey: 'img', // require əvəzinə imageKey
      },
      targets: {
        waterLiters: dailyLog.waterLiters,
        waterTargetLiters: user.targets.waterTargetLiters,
        steps: dailyLog.steps,
        stepsTarget: user.targets.stepsTarget,
        mealsCompleted: dailyLog.completedMealIds.length,
        mealsTarget: user.targets.mealsTarget,
      },
      plans: [
        {
          id: '1',
          badge: "Koçun önerisi",
          categoryText: 'ESNEME · 15 DK',
          title: 'Kalça ve sırt açma',
          subtitle: `6 hareket · ${(user.coachId as any)?.name || 'Salim Meriç'}`,
          imageKey: 'img-1',
          isCompleted: dailyLog.completedRecommendationIds.includes('1'),
        },
        {
          id: '2',
          badge: 'Sıradaki öğün',
          categoryText: 'BESLENME · 20:00',
          title: 'Akşam yemeği',
          subtitle: 'Tavuk salatası',
          extraSubtitle: '492 kcal',
          imageKey: 'img-2',
          isMeal: true,
          isCompleted: dailyLog.completedMealIds.includes('m4'),
        },
        {
          id: '3',
          badge: 'Hafif hareket',
          categoryText: 'YÜRÜYÜŞ · 20 DK',
          title: 'Sahilde yürüyüş',
          subtitle: 'Adım hedefin tamam',
          imageKey: 'img-3',
          isCompleted: dailyLog.completedRecommendationIds.includes('3'),
        },
        {
          id: '4',
          badge: 'Uyku öncesi',
          categoryText: 'NEFES · 5 DK',
          title: '4-7-8 nefesi',
          subtitle: 'Daha derin bir uyku için',
          imageKey: 'img-4',
          isCompleted: dailyLog.completedRecommendationIds.includes('4'),
        },
      ],
      coachMessage: coachNote ? {
        coachName: (user.coachId as any)?.name || 'Salim Meriç',
        roleAndTime: 'Koçun · dün 21:40',
        profileImageKey: 'imgimg',
        messageText: coachNote.text,
        waveformImageKey: 'voice',
        duration: '0:32',
      } : null,
      workoutPreview: {
        dayBadge: 'Yarın · Pazartesi',
        duration: '~55 dk',
        dayNumberText: '1. GÜN · 9 EGZERSİZ',
        title: 'Push',
        subtitle: 'İtiş · göğüs, omuz, arka kol',
        buttonText: 'Programa göz at',
        coverImageKey: 'imgant',
      },
      weeklyProgress: {
        title: 'Bu hafta',
        subtitle: '4/4 antrenman tamam',
        streakCount: 4,
        days: [
          { id: '1', dayLabel: 'PZT', status: 'completed' },
          { id: '2', dayLabel: 'SAL', status: 'completed' },
          { id: '3', dayLabel: 'ÇAR', status: 'rest' },
          { id: '4', dayLabel: 'PER', status: 'completed' },
          { id: '5', dayLabel: 'CUM', status: 'completed' },
          { id: '6', dayLabel: 'CMT', status: 'rest' },
          { id: '7', dayLabel: 'PAZ', status: 'active_rest' },
        ],
      },
      dailyQuote: quote ? {
        quote: quote.quote,
        author: quote.author,
        category: quote.category,
      } : null,
      recoveryRecipes: {
        sectionTitle: 'TOPARLANMA TARİFLERİ',
        seeAllText: 'Tümü >',
        recipes: recipes.map((r: any) => ({
          id: r._id.toString(),
          badge: r.badge,
          title: r.title,
          imageKey: r.imageKey, // eat-1, eat-2, vb.
        })),
      },
    };

    return NextResponse.json(responseData);
  } catch (error: any) {
    return NextResponse.json(
      { error: { code: 'SERVER_ERROR', message: error.message } },
      { status: 500 }
    );
  }
}