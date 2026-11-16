'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminTodayPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState<any>(null);
  const [mesaj, setMesaj] = useState('');
  const router = useRouter();

  const verileriGetir = async () => {
    const token = localStorage.getItem('adminToken');
    if (!token) { router.push('/admin/login'); return; }

    setLoading(true);
    try {
      const res = await fetch('/api/admin/today', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem('adminToken');
        router.push('/admin/login');
        return;
      }
      const result = await res.json();
      if (result.success) {
        setLogs(result.data);
        if (result.data.length > 0 && !selectedLog) setSelectedLog(result.data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { verileriGetir(); }, []);

  const handleUpdate = async () => {
    if (!selectedLog) return;
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch('/api/admin/today', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(selectedLog),
      });
      const result = await res.json();
      if (result.success) {
        setMesaj('Bugün verileri başarıyla güncellendi!');
        verileriGetir();
      } else {
        setMesaj('Hata: ' + result.error);
      }
    } catch (err) {
      setMesaj('Sunucu hatası');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Bu kaydı silmek istediğinize emin misiniz?')) return;
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch(`/api/admin/today?id=${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await res.json();
      if (result.success) {
        setMesaj('Kayıt başarıyla silindi!');
        setSelectedLog(null);
        verileriGetir();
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
          <h1 className="text-2xl font-bold text-emerald-400">Bugün (Today) Yönetim Paneli</h1>
          <div className="space-x-4">
            <button onClick={() => router.push('/admin/dashboard')} className="text-sm bg-gray-800 px-3 py-1.5 rounded-lg hover:bg-gray-700">Panele Dön</button>
            <button onClick={() => router.push('/admin/workout')} className="text-sm bg-gray-800 px-3 py-1.5 rounded-lg hover:bg-gray-700">Antrenmanlar</button>
            <button onClick={() => router.push('/admin/nutrition')} className="text-sm bg-gray-800 px-3 py-1.5 rounded-lg hover:bg-gray-700">Beslenme</button>
            <button onClick={() => { localStorage.removeItem('adminToken'); router.push('/admin/login'); }} className="text-sm bg-red-900/40 text-red-300 px-3 py-1.5 rounded-lg">Çıkış</button>
          </div>
        </div>

        {mesaj && <div className="mb-4 p-3 bg-emerald-900/50 border border-emerald-600 text-emerald-200 rounded-lg text-sm">{mesaj}</div>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-r border-gray-800 pr-4 space-y-2 max-h-[600px] overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-300 mb-3">Kayıt Listesi</h2>
            {logs.map((log) => (
              <div
                key={log._id}
                onClick={() => setSelectedLog(log)}
                className={`p-3 rounded-lg cursor-pointer transition-all flex justify-between items-center ${
                  selectedLog?._id === log._id ? 'bg-emerald-600 text-white' : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                }`}
              >
                <span className="text-sm">ID: {log._id.slice(-6)}</span>
                <button onClick={(e) => { e.stopPropagation(); handleDelete(log._id); }} className="text-red-400 text-xs bg-red-950/50 px-2 py-1 rounded">Sil</button>
              </div>
            ))}
          </div>

          <div className="md:col-span-2 pl-2 max-h-[600px] overflow-y-auto space-y-4">
            {selectedLog ? (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-300">Kayıt Detayları ve Özellikleri</h2>
                {Object.keys(selectedLog).map((key) => {
                  if (key === '_id' || key === '__v' || key === 'createdAt' || key === 'updatedAt') return null;
                  const val = selectedLog[key];
                  const isNum = typeof val === 'number';

                  return (
                    <div key={key}>
                      <label className="block text-sm text-gray-400 mb-1 capitalize">{key}</label>
                      <input
                        type={isNum ? 'number' : 'text'}
                        value={isNum ? val : (typeof val === 'object' ? JSON.stringify(val) : val ?? '')}
                        onChange={(e) => {
                          const updated = { ...selectedLog };
                          updated[key] = isNum ? Number(e.target.value) : e.target.value;
                          setSelectedLog(updated);
                        }}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-emerald-500 text-sm"
                      />
                    </div>
                  );
                })}
                <button onClick={handleUpdate} className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-6 py-2 rounded-lg transition-all shadow-md mt-4">
                  Değişiklikleri Kaydet (PUT)
                </button>
              </div>
            ) : (
              <p className="text-gray-500">Düzenlemek için soldan bir kayıt seçin.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}