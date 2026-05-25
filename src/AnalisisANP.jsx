import React, { useState, useEffect } from 'react';
import {
  Download,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  List,
  Sigma,
} from 'lucide-react';
import { useKuisionerANP } from './KuisionerANPContext';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const CRITERIA = [
  { code: 'A1', name: 'Permintaan Pasar' },
  { code: 'A2', name: 'Biaya Produksi' },
  { code: 'A3', name: 'Penggunaan Teknologi' },
  { code: 'A4', name: 'Kebijakan Pemerintah' },
];

const RI_VALUES = {
  1: 0,
  2: 0,
  3: 0.58,
  4: 0.9,
  5: 1.12,
  6: 1.24,
  7: 1.32,
  8: 1.41,
  9: 1.45,
  10: 1.49,
};

const CRITERIA_MAP = {
  'Permintaan Pasar': 0,
  'Biaya Produksi': 1,
  'Penggunaan Teknologi': 2,
  'Kebijakan Pemerintah': 3,
};

function buildPairwiseMatrixFromResponses(responses) {
  const n = CRITERIA.length;
  const matrix = Array(n).fill(null).map(() => Array(n).fill(1));
  const pairCounts = Array(n).fill(null).map(() => Array(n).fill(0));
  const pairProducts = Array(n).fill(null).map(() => Array(n).fill(0));

  responses.forEach(response => {
    if (!response.jawaban) return;
    response.jawaban.forEach(ans => {
      if (ans.nilaiSkala === null || ans.opsiTerpilih === null) return;
      
      const selected = ans.opsiTerpilih;
      const other = ans.opsiA === selected ? ans.opsiB : ans.opsiA;
      
      const i = CRITERIA_MAP[selected];
      const j = CRITERIA_MAP[other];
      
      if (i === undefined || j === undefined) return;
      
      const value = ans.nilaiSkala;
      pairProducts[i][j] += Math.log(value);
      pairProducts[j][i] += Math.log(1 / value);
      pairCounts[i][j] += 1;
      pairCounts[j][i] += 1;
    });
  });

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) {
        matrix[i][j] = 1;
      } else if (pairCounts[i][j] > 0) {
        matrix[i][j] = Math.exp(pairProducts[i][j] / pairCounts[i][j]);
      }
    }
  }

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i !== j && pairCounts[i][j] === 0) {
        matrix[i][j] = 1 / matrix[j][i];
      }
    }
  }

  return matrix;
}

function calculateGeometricMean(matrix) {
  const n = matrix.length;
  const gm = [];
  for (let i = 0; i < n; i++) {
    let product = 1;
    for (let j = 0; j < n; j++) {
      product *= matrix[i][j];
    }
    gm.push(Math.pow(product, 1 / n));
  }
  return gm;
}

function normalizeMatrix(matrix) {
  const n = matrix.length;
  const normalized = Array(n).fill(null).map(() => Array(n).fill(0));
  const colSums = Array(n).fill(0);

  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      colSums[j] += matrix[i][j];
    }
  }

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      normalized[i][j] = matrix[i][j] / colSums[j];
    }
  }

  return normalized;
}

function calculateEigenvector(normalizedMatrix) {
  const n = normalizedMatrix.length;
  const eigenvector = [];
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < n; j++) {
      sum += normalizedMatrix[i][j];
    }
    eigenvector.push(sum / n);
  }
  return eigenvector;
}

function calculateLambdaMax(eigenvector, originalMatrix) {
  const n = originalMatrix.length;
  let lambdaMax = 0;
  for (let i = 0; i < n; i++) {
    let colSum = 0;
    for (let j = 0; j < n; j++) {
      colSum += originalMatrix[i][j];
    }
    lambdaMax += eigenvector[i] * colSum;
  }
  return lambdaMax;
}

function calculateCI(lambdaMax, n) {
  return (lambdaMax - n) / (n - 1);
}

function calculateCR(ci, n) {
  const ri = RI_VALUES[n] || 1.45;
  return ci / ri;
}

function limitSupermatrix(eigenvector, iterations = 50, tolerance = 1e-10) {
  let result = [...eigenvector];
  for (let iter = 0; iter < iterations; iter++) {
    const newResult = Array(eigenvector.length).fill(0);
    for (let i = 0; i < eigenvector.length; i++) {
      for (let j = 0; j < eigenvector.length; j++) {
        if (result[j] !== 0) {
          newResult[i] += result[j] * eigenvector[(j + 1) % eigenvector.length];
        }
      }
    }
    let diff = 0;
    for (let i = 0; i < eigenvector.length; i++) {
      diff += Math.abs(newResult[i] - result[i]);
    }
    result = newResult;
    if (diff < tolerance) break;
  }
  const sum = result.reduce((a, b) => a + b, 0);
  return result.map(v => v / sum);
}

export default function AnalisisANP() {
  const { semuaJawaban, jumlahResponden } = useKuisionerANP();
  const [activeTab, setActiveTab] = useState('hasil');
  const [analysisResult, setAnalysisResult] = useState(null);

  useEffect(() => {
    if (jumlahResponden === 0) {
      return;
    }

    const computeResult = () => {
      const matrix = buildPairwiseMatrixFromResponses(semuaJawaban);
      const normalized = normalizeMatrix(matrix);
      const eigenvector = calculateEigenvector(normalized);
      const lambdaMax = calculateLambdaMax(eigenvector, matrix);
      const ci = calculateCI(lambdaMax, CRITERIA.length);
      const cr = calculateCR(ci, CRITERIA.length);
      const isConsistent = cr <= 0.1;
      
      const limitWeights = limitSupermatrix(eigenvector);

      const rankingData = CRITERIA.map((c, i) => ({
        code: c.code,
        name: c.name,
        weight: limitWeights[i],
        percentage: (limitWeights[i] * 100).toFixed(1),
      })).sort((a, b) => b.weight - a.weight)
        .map((item, idx) => ({ ...item, rank: idx + 1 }));

      return {
        matrix,
        lambdaMax: Number(lambdaMax.toFixed(4)),
        ci: Number(ci.toFixed(4)),
        cr: Number(cr.toFixed(4)),
        isConsistent,
        rankingData,
      };
    };

    setAnalysisResult(computeResult());
  }, [semuaJawaban, jumlahResponden]);

  useEffect(() => {
    if (jumlahResponden === 0) {
      setAnalysisResult(null);
    }
  }, [jumlahResponden]);

  const tabs = [
    { id: 'hasil', label: 'Hasil Akhir & Ringkasan', icon: CheckCircle2 },
    { id: 'matriks', label: 'Matriks Awal & GM', icon: BarChart3 },
  ];

  const totalKriteria = CRITERIA.length;

  if (jumlahResponden === 0) {
    return (
      <div className="p-6 font-sans bg-gray-50 min-h-screen">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Analisis ANP</h1>
            <p className="text-gray-500 mt-1">
              Belum ada data kuesioner yang tersimpan. Silakan isi kuesioner ANP terlebih dahulu.
            </p>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-8 text-center">
          <AlertCircle size={48} className="mx-auto text-amber-500 mb-3" />
          <h3 className="text-lg font-semibold text-amber-800 mb-1">Data Kuesioner Kosong</h3>
          <p className="text-sm text-amber-700">
            Tidak ada responden yang mengisi kuesioner. Hasil analisis akan muncul setelah ada data.
          </p>
        </div>
      </div>
    );
  }

  if (!analysisResult) {
    return (
      <div className="p-6 font-sans bg-gray-50 min-h-screen">
        <div className="text-center py-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-3">Memproses data kuesioner...</p>
        </div>
      </div>
    );
  }

  const { matrix, lambdaMax, ci, cr, isConsistent, rankingData } = analysisResult;
  const maxWeight = Math.max(...rankingData.map(r => r.weight));

  const chartData = rankingData.map((item) => ({
    name: item.code,
    value: item.weight,
    percentage: item.percentage,
  }));
  const COLORS = ['#2563eb', '#7c3aed', '#059669', '#d97706'];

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
              <p className="text-2xl font-semibold text-gray-900 mt-1">{totalKriteria}</p>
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
              <p className={`text-sm font-semibold mt-1 ${isConsistent ? 'text-emerald-600' : 'text-red-600'}`}>
                {isConsistent ? 'Konsisten (CR ≤ 0.10)' : 'Tidak Konsisten (CR > 0.10)'}
              </p>
            </div>
            <div className={`${isConsistent ? 'bg-emerald-600' : 'bg-red-600'} p-3 rounded-xl`}>
              <CheckCircle2 size={22} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Lambda Maks</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{lambdaMax}</p>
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
              <p className="text-2xl font-semibold text-gray-900 mt-1">{jumlahResponden}</p>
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
                      {rankingData.map(row => (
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
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {chartData.map((entry, i) => (
                            <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `${(value * 100).toFixed(1)}%`} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className={`${isConsistent ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'} border rounded-xl p-5`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {isConsistent ? (
                      <CheckCircle2 size={24} className="text-emerald-600" />
                    ) : (
                      <AlertCircle size={24} className="text-red-600" />
                    )}
                    <div>
                      <h4 className={`font-semibold ${isConsistent ? 'text-emerald-800' : 'text-red-800'}`}>
                        Matriks {isConsistent ? 'Konsisten' : 'Tidak Konsisten'}
                      </h4>
                      <p className={`text-sm ${isConsistent ? 'text-emerald-700' : 'text-red-700'}`}>
                        CR = {cr.toFixed(4)} {isConsistent ? '≤ 0.10' : '> 0.10'}
                      </p>
                    </div>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                    isConsistent ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {isConsistent ? 'CR ≤ 0.10' : 'CR > 0.10'}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Informasi Konsistensi</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg border">
                    <p className="text-xs text-gray-500">Lambda Maksimum</p>
                    <p className="text-xl font-bold text-gray-900">{lambdaMax}</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border">
                    <p className="text-xs text-gray-500">Consistency Index (CI)</p>
                    <p className="text-xl font-bold text-gray-900">{ci}</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border">
                    <p className="text-xs text-gray-500">Consistency Ratio (CR)</p>
                    <p className={`text-xl font-bold ${isConsistent ? 'text-emerald-600' : 'text-red-600'}`}>
                      {cr}
                    </p>
                  </div>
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
                      {CRITERIA.map(c => (
                        <th key={c.code} className="py-3 px-4 text-center font-semibold text-gray-700">{c.code}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {matrix.map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="py-2.5 px-4 font-medium text-gray-900">{CRITERIA[i].code}</td>
                        {row.map((val, j) => (
                          <td key={j} className="py-2.5 px-4 text-center font-mono">
                            {Number.isInteger(val) ? val : val.toFixed(3)}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr className="bg-blue-50 font-semibold">
                      <td className="py-2.5 px-4 text-gray-900">GM</td>
                      {calculateGeometricMean(matrix).map((val, i) => (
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