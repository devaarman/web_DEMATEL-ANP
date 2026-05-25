import React from 'react';
import {
  Trophy,
  FileText,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  ChevronRight,
  CheckCircle,
} from 'lucide-react';

const resultData = [
  { id: 1, rank: 1, nama: 'Monitoring Produksi Berbasis IoT', dematelScore: 0.312, anpScore: 0.296, combined: 0.304, kategori: 'Sangat Baik' },
  { id: 2, rank: 2, nama: 'Penguatan Tata Kelola & Kebijakan Digital', dematelScore: 0.247, anpScore: 0.221, combined: 0.244, kategori: 'Sangat Baik' },
  { id: 3, rank: 3, nama: 'Sistem Pendukung Keputusan (SPK)', dematelScore: 0.185, anpScore: 0.251, combined: 0.234, kategori: 'Baik' },
  { id: 4, rank: 4, nama: 'Penguatan Kapasitas Petambak', dematelScore: 0.256, anpScore: 0.232, combined: 0.218, kategori: 'Cukup' },
];

const kategoriStyle = {
  'Sangat Baik': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Baik': 'bg-blue-100 text-blue-800 border-blue-200',
  'Cukup': 'bg-amber-100 text-amber-800 border-amber-200',
};

export default function PerangkinganStrategi() {
  return (
    <div className="p-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Perangkingan Strategi</h1>
          <p className="text-gray-500 mt-1">Hasil perangkingan akhir berbasis integrasi DEMATEL-ANP</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Download size={18} />
          <span className="font-medium">Ekspor Hasil</span>
        </button>
      </div>

      {/* Statistik Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Strategi', value: 4, icon: Trophy, color: 'bg-blue-600' },
          { label: 'Rangking Selesai', value: 4, icon: CheckCircle, color: 'bg-emerald-600' },
          { label: 'Skor Terakhir', value: '77.5%', icon: FileText, color: 'bg-purple-600' },
          { label: 'Strategi Unggul', value: 'A1', icon: Trophy, color: 'bg-amber-600' },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <Icon size={22} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ranking Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="bg-gradient-to-r from-pink-600 to-pink-700 px-6 py-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Trophy size={20} />
            Hasil Perangkingan Strategi
          </h2>
          <p className="text-pink-100 text-sm mt-1">Peringkat 4 alternatif strategi Smart Salt Farming</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Rank</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Strategi</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">DEMATEL</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">ANP</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Skor Integrasi</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-600">Kategori</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {resultData.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                      row.rank === 1 ? 'bg-amber-500' : row.rank === 2 ? 'bg-gray-400' : row.rank === 3 ? 'bg-orange-400' : 'bg-slate-400'
                    }`}>
                      {row.rank}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-gray-900">{row.nama}</p>
                  </td>
                  <td className="px-4 py-4 text-right font-semibold text-purple-700">{row.dematelScore.toFixed(3)}</td>
                  <td className="px-4 py-4 text-right font-semibold text-blue-700">{row.anpScore.toFixed(3)}</td>
                  <td className="px-4 py-4 text-right">
                    <span className="font-bold text-gray-900">{(row.combined * 100).toFixed(0)}%</span>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${kategoriStyle[row.kategori]}`}>
                      {row.kategori}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Info */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-500">Menampilkan {resultData.length} dari {resultData.length} strategi</p>
          <div className="flex items-center gap-1">
            <button className="w-9 h-9 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">&lt;</button>
            <button className="w-9 h-9 rounded-lg text-sm font-medium bg-blue-600 text-white">1</button>
            <button className="w-9 h-9 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">&gt;</button>
          </div>
        </div>
      </div>

      {/* Navigasi */}
      <div className="bg-blue-600 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CheckCircle size={20} className="text-white" />
          <span className="text-white font-medium">Perangkingan Strategi — Selesai</span>
        </div>
        <button className="flex items-center gap-2 bg-white hover:bg-gray-100 text-blue-600 px-4 py-2 rounded-lg transition-colors">
          <span className="font-medium">Kembali ke Dashboard</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
