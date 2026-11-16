'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminWorkoutPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [mesaj, setMesaj] = useState('');
  const router = useRouter();

  const fetchPlans = async () => {
    const token = localStorage.getItem('adminToken');
    if (!token) { router.push('/admin/login'); return; }

    setLoading(true);
    try {
      const res = await fetch('/api/admin/workout', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('adminToken');
        router.push('/admin/login');
        return;
      }
      const result = await res.json();
      if (result.success) {
        setPlans(result.data);
        if (result.data.length > 0 && !selectedPlan) setSelectedPlan(result.data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPlans(); }, []);

  const handleUpdate = async () => {
    if (!selectedPlan) return;
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch('/api/admin/workout', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(selectedPlan),
      });
      const result = await res.json();
      if (result.success) {
        setMesaj('Antrenman planı başarıyla güncellendi!');
        fetchPlans();
      } else {
        setMesaj('Hata: ' + result.error);
      }
    } catch (err) {
      setMesaj('Sunucu hatası');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bu planı silmek istediğinize emin misiniz?')) return;
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch(`/api/admin/workout?id=${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await res.json();
      if (result.success) {
        setMesaj('Plan başarıyla silindi!');
        setSelectedPlan(null);
        fetchPlans();
      }
    } catch (err) {
      setMesaj('Silinirken hata oluştu');
    }
  };

  if (loading) return <div className="p-8 text-white bg-gray-950 min-h-screen">Yükleniyor...</div>;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8">
      <div className="max-w-6xl mx-auto bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-emerald-400">Antrenman Planları Yönetimi (Detaylı)</h1>
          <div className="space-x-4">
            <button onClick={() => router.push('/admin/dashboard')} className="text-sm bg-gray-800 px-3 py-1.5 rounded-lg hover:bg-gray-700">Panele Dön</button>
            <button onClick={() => router.push('/admin/today')} className="text-sm bg-gray-800 px-3 py-1.5 rounded-lg hover:bg-gray-700">Bugün</button>
            <button onClick={() => router.push('/admin/nutrition')} className="text-sm bg-gray-800 px-3 py-1.5 rounded-lg hover:bg-gray-700">Beslenme</button>
            <button onClick={() => { localStorage.removeItem('adminToken'); router.push('/admin/login'); }} className="text-sm bg-red-900/40 text-red-300 px-3 py-1.5 rounded-lg">Çıkış</button>
          </div>
        </div>

        {mesaj && <div className="mb-4 p-3 bg-emerald-900/50 border border-emerald-600 text-emerald-200 rounded-lg text-sm">{mesaj}</div>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-r border-gray-800 pr-4 space-y-2 max-h-[700px] overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-300 mb-3">Plan Listesi</h2>
            {plans.map((plan) => (
              <div
                key={plan._id}
                onClick={() => setSelectedPlan(plan)}
                className={`p-3 rounded-lg cursor-pointer transition-all flex justify-between items-center ${
                  selectedPlan?._id === plan._id ? 'bg-emerald-600 text-white' : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                }`}
              >
                <span className="text-sm">Kullanıcı ID: {plan.userId?._id ? plan.userId._id.slice(-6) : plan.userId?.toString().slice(-6)}</span>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(plan._id); }} className="text-red-400 text-xs bg-red-950/50 px-2 py-1 rounded">Sil</button>
              </div>
            ))}
          </div>

          <div className="md:col-span-2 pl-2 max-h-[700px] overflow-y-auto space-y-6">
            {selectedPlan ? (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-emerald-400">Haftalık Günler ve Egzersiz Detayları</h2>
                
                {selectedPlan.days?.map((day: any, dIndex: number) => (
                  <div key={dIndex} className="bg-gray-800/40 border border-gray-700 p-4 rounded-xl space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-700 pb-2">
                      <span className="font-bold text-emerald-300">Gün: {day.dayKey} ({day.type})</span>
                      <span className="text-xs text-gray-400">No: {day.dayNumber}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Gün Başlığı (Title)</label>
                        <input
                          type="text"
                          value={day.title || ''}
                          onChange={(e) => {
                            const updated = JSON.parse(JSON.stringify(selectedPlan));
                            updated.days[dIndex].title = e.target.value;
                            setSelectedPlan(updated);
                          }}
                          className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-1.5 text-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Alt Başlık (Subtitle)</label>
                        <input
                          type="text"
                          value={day.subtitle || ''}
                          onChange={(e) => {
                            const updated = JSON.parse(JSON.stringify(selectedPlan));
                            updated.days[dIndex].subtitle = e.target.value;
                            setSelectedPlan(updated);
                          }}
                          className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-1.5 text-white text-sm"
                        />
                      </div>
                    </div>

                    {/* Bölümler (Sections & Exercises) */}
                    <div className="space-y-3 mt-3">
                      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Bölümler ve Egzersizler</span>
                      {day.sections?.map((section: any, sIndex: number) => (
                        <div key={sIndex} className="bg-gray-900 p-3 rounded-lg border border-gray-800 space-y-2">
                          <div className="text-xs font-bold text-amber-400">{section.categoryTitle} ({section.countText})</div>
                          
                          {section.exercises?.map((ex: any, eIndex: number) => (
                            <div key={eIndex} className="bg-gray-950 p-2 rounded border border-gray-800 text-xs flex flex-col gap-1">
                              <div className="flex justify-between text-gray-300 font-semibold">
                                <span>{ex.numberStr}. {ex.title}</span>
                              </div>
                              <input
                                type="text"
                                value={ex.details || ''}
                                onChange={(e) => {
                                  const updated = JSON.parse(JSON.stringify(selectedPlan));
                                  updated.days[dIndex].sections[sIndex].exercises[eIndex].details = e.target.value;
                                  setSelectedPlan(updated);
                                }}
                                className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-white"
                                placeholder="Set, tekrar, sn detayları"
                              />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <button onClick={handleUpdate} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2.5 rounded-lg transition-all shadow-md mt-4">
                  Antrenman Planını Kaydet (PUT)
                </button>
              </div>
            ) : (
              <p className="text-gray-500">Düzenlemek için soldan bir plan seçin.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}