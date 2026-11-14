import type { WorkoutDayDetail } from '../types/workout';

export const mockWorkoutDays: WorkoutDayDetail[] = [
  {
    dayKey: 'PZT',
    dayNumber: 1,
    type: 'workout',
    badgeText: 'YARIN · PAZARTESİ · 9 EGZERSİZ',
    title: 'Push',
    subtitle: 'İtiş · ~55 dk · 21 set',
    coverImage: require('../../assets/work1.jpg'),
    buttonText: 'Antrenmanını başlat',
    isRestButton: false,
    sections: [
      {
        categoryTitle: 'MOBİLİZASYON',
        countText: '2 egzersiz',
        exercises: [
          { id: '1', numberStr: '01', title: 'Shoulders Tap', details: '2 set · 10 tekrar · 60 sn', image: require('../../assets/work2.jpg') },
          { id: '2', numberStr: '02', title: 'Cobra Press', details: '2 set · 10 tekrar · 60 sn', image: require('../../assets/work2.jpg') },
        ],
      },
      {
        categoryTitle: 'KUVVET',
        countText: '6 egzersiz',
        exercises: [
          { id: '3', numberStr: '03', title: 'Machine Chest Press', details: '4 set · 8-10 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '4', numberStr: '04', title: 'Incline Dumbbell Press', details: '3 set · 10 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '5', numberStr: '05', title: 'Shoulder Press', details: '3 set · 10 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '6', numberStr: '06', title: 'Cable Fly', details: '3 set · 12 tekrar · 60 sn', image: require('../../assets/work2.jpg') },
          { id: '7', numberStr: '07', title: 'Lateral Raise', details: '3 set · 15 tekrar · 45 sn', image: require('../../assets/work2.jpg') },
          { id: '8', numberStr: '08', title: 'Triceps Pushdown', details: '3 set · 12 tekrar · 60 sn', image: require('../../assets/work2.jpg') },
        ],
      },
      {
        categoryTitle: 'SOĞUMA',
        countText: '1 egzersiz',
        exercises: [
          { id: '9', numberStr: '09', title: 'Göğüs ve omuz esnetme', details: '5 dk.', image: require('../../assets/work2.jpg') },
        ],
      },
    ],
  },
  {
    dayKey: 'SAL',
    dayNumber: 2,
    type: 'workout',
    badgeText: 'SALI · 2. GÜN · 8 EGZERSİZ',
    title: 'Pull',
    subtitle: 'Çekiş · ~50 dk · 20 set',
    coverImage: require('../../assets/work3.jpg'),
    buttonText: 'Antrenmanını başlat',
    isRestButton: false,
    sections: [
      {
        categoryTitle: 'MOBİLİZASYON',
        countText: '2 egzersiz',
        exercises: [
          { id: '201', numberStr: '01', title: 'Cat-Cow', details: '2 set · 10 tekrar · 45 sn', image: require('../../assets/work2.jpg') },
          { id: '202', numberStr: '02', title: 'Band Pull-Apart', details: '2 set · 15 tekrar · 45 sn', image: require('../../assets/work2.jpg') },
        ],
      },
      {
        categoryTitle: 'KUVVET',
        countText: '5 egzersiz',
        exercises: [
          { id: '203', numberStr: '03', title: 'Lat Pulldown', details: '4 set · 8-10 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '204', numberStr: '04', title: 'Seated Cable Row', details: '3 set · 10 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '205', numberStr: '05', title: 'Chest Supported Row', details: '3 set · 10 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '206', numberStr: '06', title: 'Face Pull', details: '3 set · 15 tekrar · 60 sn', image: require('../../assets/work2.jpg') },
          { id: '207', numberStr: '07', title: 'Dumbbell Curl', details: '3 set · 12 tekrar · 60 sn', image: require('../../assets/work2.jpg') },
        ],
      },
      {
        categoryTitle: 'SOĞUMA',
        countText: '1 egzersiz',
        exercises: [
          { id: '208', numberStr: '08', title: 'Sırt və kol esnetme', details: '5 dk.', image: require('../../assets/work2.jpg') },
        ],
      },
    ],
  },
  {
    dayKey: 'ÇAR',
    dayNumber: 3,
    type: 'rest',
    restTitle: 'Dinlenme günü',
    restSubtitle: 'Bu gün programında antrenman yok. Kaslar dinlenirken büyür; hafif hareket yeterli.',
    buttonText: 'Esneme rutinini başlat',
    isRestButton: true,
    sections: [
      {
        categoryTitle: 'ÖNERİLENLER',
        countText: '3 egzersiz',
        exercises: [
          { id: '301', numberStr: '01', title: 'Kalça ve sırt açma', details: '15 dk · 6 hareket', image: require('../../assets/work2.jpg') },
          { id: '302', numberStr: '02', title: 'Hafif yürüyüş', details: '20-30 dk', image: require('../../assets/work2.jpg') },
          { id: '303', numberStr: '03', title: '4-7-8 nefesi', details: '5 dk · uyku öncesi', image: require('../../assets/work2.jpg') },
        ],
      },
    ],
  },
  {
    dayKey: 'PER',
    dayNumber: 4,
    type: 'workout',
    badgeText: 'PERŞEMBE · 4. GÜN · 8 EGZERSİZ',
    title: 'Legs',
    subtitle: 'Bacak · ~60 dk · 21 set',
    coverImage: require('../../assets/work4.jpg'),
    buttonText: 'Antrenmanını başlat',
    isRestButton: false,
    sections: [
      {
        categoryTitle: 'MOBİLİZASYON',
        countText: '2 egzersiz',
        exercises: [
          { id: '401', numberStr: '01', title: 'Hip Circles', details: '2 set · 10 tekrar · 45 sn', image: require('../../assets/work2.jpg') },
          { id: '402', numberStr: '02', title: 'Goblet Squat Hold', details: '2 set · 30 sn · 45 sn', image: require('../../assets/work2.jpg') },
        ],
      },
      {
        categoryTitle: 'KUVVET',
        countText: '5 egzersiz',
        exercises: [
          { id: '403', numberStr: '03', title: 'Back Squat', details: '4 set · 6-8 tekrar · 120 sn', image: require('../../assets/work2.jpg') },
          { id: '404', numberStr: '04', title: 'Romanian Deadlift', details: '3 set · 8-10 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '405', numberStr: '05', title: 'Leg Press', details: '3 set · 12 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '406', numberStr: '06', title: 'Walking Lunge', details: '3 set · 10 tekrar / bacak · 60 sn', image: require('../../assets/work2.jpg') },
          { id: '407', numberStr: '07', title: 'Calf Raise', details: '4 set · 15 tekrar · 45 sn', image: require('../../assets/work2.jpg') },
        ],
      },
      {
        categoryTitle: 'SOĞUMA',
        countText: '1 egzersiz',
        exercises: [
          { id: '408', numberStr: '08', title: 'Kalça ve bacak esnetme', details: '6 dk.', image: require('../../assets/work2.jpg') },
        ],
      },
    ],
  },
  {
    dayKey: 'CUM',
    dayNumber: 5,
    type: 'workout',
    badgeText: 'CUMA · 5. GÜN · 8 EGZERSİZ',
    title: 'Upper',
    subtitle: 'Üst vücut · ~55 dk · 20 set',
    coverImage: require('../../assets/work5.jpg'),
    buttonText: 'Antrenmanını başlat',
    isRestButton: false,
    sections: [
      {
        categoryTitle: 'MOBİLİZASYON',
        countText: '2 egzersiz',
        exercises: [
          { id: '501', numberStr: '01', title: 'Arm Circles', details: '2 set · 15 tekrar · 30 sn', image: require('../../assets/work2.jpg') },
          { id: '502', numberStr: '02', title: 'Scapula Push-up', details: '2 set · 10 tekrar · 45 sn', image: require('../../assets/work2.jpg') },
        ],
      },
      {
        categoryTitle: 'KUVVET',
        countText: '5 egzersiz',
        exercises: [
          { id: '503', numberStr: '03', title: 'Bench Press', details: '4 set · 6-8 tekrar · 120 sn', image: require('../../assets/work2.jpg') },
          { id: '504', numberStr: '04', title: 'Pull-up', details: '3 set · maks. tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '505', numberStr: '05', title: 'Arnold Press', details: '3 set · 10 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '506', numberStr: '06', title: 'Dips', details: '3 set · 10 tekrar · 90 sn', image: require('../../assets/work2.jpg') },
          { id: '507', numberStr: '07', title: 'Hammer Curl', details: '3 set · 12 tekrar · 60 sn', image: require('../../assets/work2.jpg') },
        ],
      },
      {
        categoryTitle: 'SOĞUMA',
        countText: '1 egzersiz',
        exercises: [
          { id: '508', numberStr: '08', title: 'Üst vücut esnetme', details: '5 dk.', image: require('../../assets/work2.jpg') },
        ],
      },
    ],
  },
  {
    dayKey: 'CMT',
    dayNumber: 6,
    type: 'rest',
    restTitle: 'Dinlenme günü',
    restSubtitle: 'Haftanın yorgunluğunu atma zamanı. Hafif yürüyüş veya mobilizasyon yapabilirsin.',
    buttonText: 'Esneme rutinini başlat',
    isRestButton: true,
    sections: [
      {
        categoryTitle: 'ÖNERİLENLER',
        countText: '2 egzersiz',
        exercises: [
          { id: '601', numberStr: '01', title: 'Genel mobilizasyon', details: '10 dk', image: require('../../assets/work2.jpg') },
          { id: '602', numberStr: '02', title: 'Nefes egzersizi', details: '5 dk', image: require('../../assets/work2.jpg') },
        ],
      },
    ],
  },
  {
    dayKey: 'PAZ',
    dayNumber: 7,
    type: 'rest',
    restTitle: 'Dinlenme günü',
    restSubtitle: 'Yeni haftaya zinde hazırlan. Dinlenmek de gelişimin en önemli parçasıdır.',
    buttonText: 'Esneme rutinini başlat',
    isRestButton: true,
    sections: [
      {
        categoryTitle: 'ÖNERİLENLER',
        countText: '2 egzersiz',
        exercises: [
          { id: '701', numberStr: '01', title: 'Pazartesiye hazırlık esnemesi', details: '15 dk', image: require('../../assets/work2.jpg') },
          { id: '702', numberStr: '02', title: 'Meditasyon ve nefes', details: '10 dk', image: require('../../assets/work2.jpg') },
        ],
      },
    ],
  },
];