import React from 'react';
import {
  GitMerge,
  Download,
  FileText,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  CheckCircle,
} from 'lucide-react';

const integrationData = [
  { id: 1, name: 'Monitoring Produksi Berbasis IoT', dematelScore: 0.312, anpScore: 0.296, combined: 0.304 },
  { id: 2, name: 'Sistem Pendukung Keputusan (SPK)', dematelScore: 0.247, anpScore: 0.221, combined: 0.234 },
  { id: 3, name: 'Penguatan Kapasitas Petambak', dematelScore: 0.185, anpScore: 0.251, combined: 0.218 },
  { id: 4, name: 'Penguatan Tata Kelola & Kebijakan Digital', dematelScore: 0.256, anpScore: 0.232, combined: 0.244 },
];

export default function IntegrasiDematelAnp() {
  const totalCombined = integrationData.reduce((acc, d) => acc + d.combined, 0);

  return (
    <div className="p-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Integrasi DEMATEL-ANP</h1>
          <p className="text-gray-500 mt-1">Hasil integrasi skor DEMATEL dan ANP untuk analisis perangkingan strategi</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Download size={18} />
          <span className="font-medium">Ekspor Hasil</span>
        </button>
      </div>

      {/* Integration Stat Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <GitMerge size={20} />
            Ringkasan Integrasi
          </h2>
          <div className="flex items-center gap-2 bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-full">
            <Activity size={14} />
            Siap Perangkingan
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Strategi', value: 4 },
              { label: 'DEMATEL', value: '9 Faktor' },
              { label: 'ANP', value: '4 Node' },
              { label: 'Selesai', value: '100%' },
            ].map((item, index) => (
              <div key={index} className="text-center p-4 bg-indigo-50 rounded-xl">
                <p className="text-2xl font-bold text-indigo-700">{item.value}</p>
                <p className="text-xs text-gray-600 mt-1">{item.label}</p>
              </div>
            ))}
          </div>

          <h3 className="text-sm font-semibold text-gray-700 mb-3">Skor Integrasi DEMATEL × ANP</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600">#</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-600">Strategi</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-600">DEMATEL</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-600">ANP</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-600">Integrasi</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-600">Perubahan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {integrationData.map((row, index) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold ${index === 0 ? 'bg-amber-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-400' : 'bg-slate-400'}`}>
                      {index + 1}
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-900">{row.name}</td>
                  <td className="py-3 px-4 text-right font-semibold text-purple-700">{row.dematelScore.toFixed(3)}</td>
                  <td className="py-3 px-4 text-right font-semibold text-blue-700">{row.anpScore.toFixed(3)}</td>
                  <td className="py-3 px-4 text-right font-bold text-gray-900">{row.combined.toFixed(3)}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${index === 0 ? 'text-green-600' : index === 1 ? 'text-gray-500' : index === 2 ? 'text-red-500' : 'text-gray-400'}`}>
                      {index === 0 ? <ArrowUpRight size={12} /> : index === 2 ? <ArrowDownRight size={12} /> : '—'}
                      {index === 0 ? 'Naik' : index === 2 ? 'Turun' : 'Sama'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
        <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-amber-800">Metode Integrasi DEMATEL-ANP</p>
          <p className="text-sm text-amber-700 mt-1">
            Hasil perangkingan berikut telah disusun dengan menggabungkan skor DEMATEL (direct/indirect influence) dan ANP (supermatrix & limit matrix) untuk menentukan alternatif strategi yang paling unggul.
          </p>
        </div>
      </div>

      {/* Navigasi */}
      <div className="bg-blue-600 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CheckCircle size={20} className="text-white" />
          <span className="text-white font-medium">Selanjutnya: Perangkingan Strategi</span>
        </div>
        <button className="flex items-center gap-2 bg-white hover:bg-gray-100 text-blue-600 px-4 py-2 rounded-lg transition-colors">
          <span className="font-medium">Lanjut</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
