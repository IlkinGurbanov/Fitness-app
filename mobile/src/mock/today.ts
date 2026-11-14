import type { CoachMessageData, DailyQuoteData, RecoveryRecipesData, TodayScreenData, WeeklyProgressData, WorkoutPreviewData } from '../types/today';

export const mockTodayData: TodayScreenData = {
  user: {
    name: 'Mertkan',
    coachName: 'Salim Meriç',
  },
  day: {
    dateLabel: 'Pazar, 8 Kasım',
    type: 'dinlenme',
    subtitle: 'Toparlanmaya da yer aç.',
    tomorrowHighlight: 'Yarın Push.',
    coverImage: require('../../assets/img.png'),
  },
  targets: {
    waterLiters: 2.5,
    waterTargetLiters: 4,
    steps: 8240,
    stepsTarget: 8000,
    mealsCompleted: 4,
    mealsTarget: 5,
  },
  plans: [
    {
      id: '1',
      badge: 'Koçun önerisi',
      categoryText: 'ESNEME · 15 DK',
      title: 'Kalça ve sırt açma',
      subtitle: '6 hareket · Salim Meriç',
      image: require('../../assets/img-1.jpg'),
      isCompleted: false,
    },
    {
      id: '2',
      badge: 'Sıradaki öğün',
      categoryText: 'BESLENME · 20:00',
      title: 'Akşam yemeği',
      subtitle: 'Tavuk salatası',
      extraSubtitle: '492 kcal',
      image: require('../../assets/img-2.jpg'),
      isMeal: true, // Beslenme səhifəsinə gedən və "Yedim" düyməsi olan kart
      isCompleted: false,
    },
    {
      id: '3',
      badge: 'Hafif hareket',
      categoryText: 'YÜRÜYÜŞ · 20 DK',
      title: 'Sahilde yürüyüş',
      subtitle: 'Adım hedefin tamam',
      image: require('../../assets/img-3.jpg'),
      isCompleted: true, // Sağ yuxarıda "Yapıldı" yazısı olan kart
    },
    {
      id: '4',
      badge: 'Uyku öncesi',
      categoryText: 'NEFES · 5 DK',
      title: '4-7-8 nefesi',
      subtitle: 'Daha derin bir uyku için',
      image: require('../../assets/img-4.jpg'),
      isCompleted: false,
    },
  ],
};

export const mockCoachMessage: CoachMessageData = {
  coachName: 'Salim Meriç',
  roleAndTime: 'Koçun · dün 21:40',
  profileImage: require('../../assets/imgimg.jpg'), // Profil şəklinin yolu
  messageText: "Kilo düşüşün istikrarlı, eline sağlık. Bugün dinlen ama proteinini 170 g'ın altına düşürme; yarın Push'ta göğüs ağırlıklarını 2,5 kg artırıyoruz.",
  waveformImage: require('../../assets/voice.png'),
  duration: '0:32',
};

export const mockWorkoutPreview: WorkoutPreviewData = {
  dayBadge: 'Yarın · Pazartesi',
  duration: '~55 dk',
  dayNumberText: '1. GÜN · 9 EGZERSİZ',
  title: 'Push',
  subtitle: 'İtiş · göğüs, omuz, arka kol',
  buttonText: 'Programa göz at',
  coverImage: require('../../assets/imgant.jpg'), // Şəkil yolunu buraya qoyacaqsan
};

export const mockWeeklyProgress: WeeklyProgressData = {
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
};

export const mockDailyQuote: DailyQuoteData = {
  quote: 'Zorluklar zihni güçlendirir, tıpkı emeğin bedeni güçlendirdiği gibi.',
  author: 'Seneca',
  category: 'Günün sözü',
};


export const mockRecoveryRecipes: RecoveryRecipesData = {
  sectionTitle: 'TOPARLANMA TARİFLERİ',
  seeAllText: 'Tümü >',
  recipes: [
    {
      id: '1',
      badge: 'AKŞAM',
      title: 'Fırında somon',
      image: require('../../assets/eat-1.jpg'), // Şəkil yollarını bura qoyacaqsan
    },
    {
      id: '2',
      badge: 'KAHVALTI',
      title: 'Muzlu yulaf kasesi',
      image: require('../../assets/eat-2.jpg'),
    },
    {
      id: '3',
      badge: 'ÖĞLE',
      title: 'Izgara tavuk pilav',
      image: require('../../assets/eat-3.jpg'),
    },
    {
      id: '4',
      badge: 'ARA ÖĞÜN',
      title: 'Muz ve kuruyemiş',
      image: require('../../assets/eat-4.jpg'),
    },
  ],
};