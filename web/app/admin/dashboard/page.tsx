'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [yukleniyor, setYukleniyor] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Token kontrolü
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
    } else {
      setYukleniyor(false);
    }
  }, [router]);

  if (yukleniyor) {
    return <div className="p-8 text-white bg-gray-950 min-h-screen">Yükleniyor...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-gray-900 border border-gray-800 rounded-xl p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-emerald-400">Admin Yönetim Paneli</h1>
            <p className="text-sm text-gray-400 mt-1">Fitness uygulamasının tüm veritabanını buradan yönetebilirsiniz.</p>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem('adminToken');
              router.push('/admin/login');
            }}
            className="bg-red-900/40 border border-red-700 text-red-300 px-4 py-2 rounded-lg hover:bg-red-900/60 text-sm font-medium transition-all"
          >
            Çıkış Yap
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bugün (Today) Modülü */}
          <div 
            onClick={() => router.push('/admin/today')}
            className="bg-gray-800/50 border border-gray-700 hover:border-emerald-500 p-6 rounded-xl cursor-pointer transition-all hover:scale-105 group"
          >
            <div className="text-emerald-400 text-xl font-bold mb-2 group-hover:text-emerald-300">📅 Bugün (Gündelik)</div>
            <p className="text-sm text-gray-400">Kullanıcıların su, adım ve günlük aktivite kayıtlarını yönetin.</p>
          </div>

          {/* Antrenman Modülü */}
          <div 
            onClick={() => router.push('/admin/workout')}
            className="bg-gray-800/50 border border-gray-700 hover:border-emerald-500 p-6 rounded-xl cursor-pointer transition-all hover:scale-105 group"
          >
            <div className="text-emerald-400 text-xl font-bold mb-2 group-hover:text-emerald-300">🏋️ Antrenmanlar</div>
            <p className="text-sm text-gray-400">Haftalık antrenman planlarını, egzersizleri ve gün yapılarını düzenleyin.</p>
          </div>

          {/* Beslenme Modülü */}
          <div 
            onClick={() => router.push('/admin/nutrition')}
            className="bg-gray-800/50 border border-gray-700 hover:border-emerald-500 p-6 rounded-xl cursor-pointer transition-all hover:scale-105 group"
          >
            <div className="text-emerald-400 text-xl font-bold mb-2 group-hover:text-emerald-300">🥗 Beslenme (Plan A/B)</div>
            <p className="text-sm text-gray-400">Kalori hedeflerini, öğün listelerini ve koç notlarını ayarlayın.</p>
          </div>
        </div>
      </div>
    </div>
  );
}