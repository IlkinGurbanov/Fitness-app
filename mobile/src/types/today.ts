export type DayType = 'dinlenme' | 'antrenman';
import type { ImageSourcePropType } from 'react-native';

export interface UserSummary {
  name: string;
  coachName: string;
}

export interface DayInfo {
  dateLabel: string;
  type: DayType;
  subtitle: string;
  tomorrowHighlight: string;
  coverImage: ImageSourcePropType;
}

export interface DailyTargets {
  waterLiters: number;
  waterTargetLiters: number;
  steps: number;
  stepsTarget: number;
  mealsCompleted: number;
  mealsTarget: number;
}

export interface PlanItem {
  id: string;
  badge: string;
  categoryText: string; // Məsələn: "ESNEME · 15 DK", "BESLENME · 20:00", və s.
  title: string;        // Məsələn: "Kalça ve sırt açma", "Akşam yemeği"
  subtitle?: string;    // 1-ci kart üçün: "6 hareket · Salim Meriç"
  extraSubtitle?: string; // 2-ci və digər kartlar üçün 3-cü sətir: "Tavuk salatası · 492 kcal"
  image: ImageSourcePropType;
  isCompleted?: boolean;   // 3-cü kartdakı "Yapıldı" statusu üçün
  isMeal?: boolean;        // 2-ci kartdakı "Yedim" düyməsi və Beslenme keçidi üçün
}

export interface TodayScreenData {
  user: UserSummary;
  day: DayInfo;
  targets: DailyTargets;
  plans: PlanItem[];
}

export interface CoachMessageData {
  coachName: string;
  roleAndTime: string; // "Koçun · dün 21:40"
  profileImage: ImageSourcePropType;
  messageText: string;
  waveformImage: ImageSourcePropType;
  duration: string; // "0:32"
}

export interface WorkoutPreviewData {
  dayBadge: string;       // "Yarın · Pazartesi"
  duration: string;       // "~55 dk"
  dayNumberText: string;  // "1. GÜN · 9 EGZERSİZ"
  title: string;          // "Push"
  subtitle: string;       // "İtiş · göğüs, omuz, arka kol"
  buttonText: string;     // "Programa göz at"
  coverImage: ImageSourcePropType;
}

export type DayStatusType = 'completed' | 'rest' | 'active_rest';

export interface WeekDayItem {
  id: string;
  dayLabel: string;   // "PZT", "SAL", və s.
  status: DayStatusType; // "completed" (qırmızı tik), "rest" (tünd aypara), "active_rest" (çərçivəli aypara)
}

export interface WeeklyProgressData {
  title: string;        // "Bu hafta"
  subtitle: string;     // "4/4 antrenman tamam"
  streakCount: number;  // 4
  days: WeekDayItem[];
}
export interface DailyQuoteData {
  quote: string;   // "Zorluklar zihni güçlendirir, tıpkı emeğin bedeni güçlendirdiği gibi."
  author: string;  // "Seneca"
  category: string;// "Günün sözü"
}


export interface RecipeItem {
  id: string;
  badge: string;     // Məsələn: "AKŞAM", "KAHVALTI", "ÖĞLE", "ARA ÖĞÜN"
  title: string;     // Məsələn: "Fırında somon", "Muzlu yulaf kasesi", və s.
  image: ImageSourcePropType;
}

export interface RecoveryRecipesData {
  sectionTitle: string; // "TOPARLANMA TARİFLERİ"
  seeAllText: string;   // "Tümü >"
  recipes: RecipeItem[];
}