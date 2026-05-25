import React, { useState } from 'react';
import {
  Download,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  List,
  Sigma,
} from 'lucide-react';

const dummyRankingData = [
  { rank: 1, code: 'C1', name: 'Permintaan Pasar', weight: 0.4250, percentage: '42.5' },
  { rank: 2, code: 'C2', name: 'Biaya Produksi', weight: 0.2500, percentage: '25.0' },
  { rank: 3, code: 'C3', name: 'Penggunaan Teknologi', weight: 0.1875, percentage: '18.8' },
  { rank: 4, code: 'C4', name: 'Kebijakan Pemerintah', weight: 0.1375, percentage: '13.8' },
];

const dummyMatrixData = [
  [1, 3, 2, 4],
  [0.33, 1, 0.5, 2],
  [0.5, 2, 1, 3],
  [0.25, 0.5, 0.33, 1],
];

const dummyGMData = [2.10, 1.20, 0.90, 0.70];

export default function AnalisisANP() {
  const [activeTab, setActiveTab] = useState('hasil');
  const maxWeight = Math.max(...dummyRankingData.map(r => r.weight));

  const tabs = [
    { id: 'hasil', label: 'Hasil Akhir & Ringkasan', icon: CheckCircle2 },
    { id: 'matriks', label: 'Matriks Awal & GM', icon: BarChart3 },
  ];

  return (
    <div className="p-6 font-sans bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Analisis ANP</h1>
          <p className="text-gray-500 mt-1">
            Hasil analisis Network Analytic Hierarchy Process untuk perangkingan strategi
          </p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Download size={18} />
          <span className="font-medium">Ekspor Hasil</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Kriteria</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">4</p>
            </div>
            <div className="bg-blue-600 p-3 rounded-xl">
              <List size={22} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Status Konsistensi</p>
              <p className="text-sm font-semibold mt-1 text-emerald-600">
                Konsisten (CR ≤ 0.10)
              </p>
            </div>
            <div className="bg-emerald-600 p-3 rounded-xl">
              <CheckCircle2 size={22} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Lambda Maks</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">4.0500</p>
            </div>
            <div className="bg-purple-600 p-3 rounded-xl">
              <Sigma size={22} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Responden</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">3</p>
            </div>
            <div className="bg-indigo-600 p-3 rounded-xl">
              <BarChart3 size={22} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors border-b-2 whitespace-nowrap
                  ${activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {activeTab === 'hasil' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Hasil Akhir & Ringkasan</h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-5">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <BarChart3 size={16} className="text-blue-600" />
                    Bobot Prioritas Kriteria
                  </h4>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-2 px-3 text-xs font-semibold text-gray-600 uppercase">Rank</th>
                        <th className="text-left py-2 px-3 text-xs font-semibold text-gray-600 uppercase">Kode</th>
                        <th className="text-left py-2 px-3 text-xs font-semibold text-gray-600 uppercase">Nama Kriteria</th>
                        <th className="text-right py-2 px-3 text-xs font-semibold text-gray-600 uppercase">Bobot</th>
                        <th className="text-center py-2 px-3 text-xs font-semibold text-gray-600 uppercase">Progress</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {dummyRankingData.map(row => (
                        <tr key={row.code} className="hover:bg-white">
                          <td className="py-2.5 px-3 font-medium text-gray-900">{row.rank}</td>
                          <td className="py-2.5 px-3">
                            <span className="inline-flex items-center justify-center w-8 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                              {row.code}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-medium text-gray-800">{row.name}</td>
                          <td className="py-2.5 px-3 text-right font-semibold text-gray-900">{row.weight.toFixed(4)}</td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-blue-600 rounded-full"
                                  style={{ width: `${(row.weight / maxWeight) * 100}%` }}
                                />
                              </div>
                              <span className="text-xs text-gray-600 w-12">{row.percentage}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="bg-gray-50 rounded-xl p-5">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <Sigma size={16} className="text-blue-600" />
                    Visualisasi Distribusi Bobot
                  </h4>
                  <div className="flex items-center justify-center h-64">
                    <svg viewBox="0 0 100 100" className="w-48 h-48">
                      {(() => {
                        let cumulative = 0;
                        return dummyRankingData.map((row, i) => {
                          const percentage = row.weight * 100;
                          const dashArray = (percentage / 100) * 251.2;
                          const dashOffset = 251.2 - cumulative;
                          cumulative += dashArray;
                          const colors = ['#2563eb', '#7c3aed', '#059669', '#d97706'];
                          return (
                            <circle
                              key={row.code}
                              cx="50"
                              cy="50"
                              r="40"
                              fill="none"
                              stroke={colors[i]}
                              strokeWidth="20"
                              strokeDasharray={dashArray}
                              strokeDashoffset={-dashOffset + 251.2}
                              className="transition-all duration-700"
                            />
                          );
                        });
                      })()}
                      <circle cx="50" cy="50" r="25" fill="white" />
                      <text x="50" y="48" textAnchor="middle" className="text-xs font-bold fill-gray-700">
                        {dummyRankingData[0]?.percentage}%
                      </text>
                      <text x="50" y="58" textAnchor="middle" className="text-[10px] fill-gray-500">
                        Tertinggi
                      </text>
                    </svg>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4 mt-2">
                    {dummyRankingData.map((row, i) => {
                      const colors = ['bg-blue-600', 'bg-purple-600', 'bg-emerald-600', 'bg-amber-600'];
                      return (
                        <div key={row.code} className="flex items-center gap-1.5">
                          <div className={`w-3 h-3 rounded-full ${colors[i]}`} />
                          <span className="text-xs text-gray-600">{row.name.split(' ')[0]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={24} className="text-emerald-600" />
                    <div>
                      <h4 className="font-semibold text-emerald-800">Matriks Konsisten</h4>
                      <p className="text-sm text-emerald-700">CR = 0.0500 ≤ 0.10</p>
                    </div>
                  </div>
                  <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-emerald-100 text-emerald-800">
                    CR ≤ 0.10
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'matriks' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Matriks Perbandingan & Geometric Mean</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="py-3 px-4 text-left font-semibold text-gray-700">Kriteria</th>
                      <th className="py-3 px-4 text-center font-semibold text-gray-700">C1</th>
                      <th className="py-3 px-4 text-center font-semibold text-gray-700">C2</th>
                      <th className="py-3 px-4 text-center font-semibold text-gray-700">C3</th>
                      <th className="py-3 px-4 text-center font-semibold text-gray-700">C4</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {dummyMatrixData.map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="py-2.5 px-4 font-medium text-gray-900">C{i + 1}</td>
                        {row.map((val, j) => (
                          <td key={j} className="py-2.5 px-4 text-center font-mono">
                            {Number.isInteger(val) ? val : val.toFixed(3)}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr className="bg-blue-50 font-semibold">
                      <td className="py-2.5 px-4 text-gray-900">GM</td>
                      {dummyGMData.map((val, i) => (
                        <td key={i} className="py-2.5 px-4 text-center font-mono text-blue-700">
                          {val.toFixed(3)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-blue-600 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BarChart3 size={20} className="text-white" />
          <span className="text-white font-medium">Selanjutnya: Integrasi DEMATEL-ANP</span>
        </div>
        <button className="flex items-center gap-2 bg-white hover:bg-gray-100 text-blue-600 px-4 py-2 rounded-lg transition-colors">
          <span className="font-medium">Lanjut</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  );
}