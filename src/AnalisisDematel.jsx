import { useState } from 'react';
import {
  BarChart3,
  ChevronRight,
  FileText,
  Info,
  AlertCircle,
  Download,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  ClipboardList,
} from 'lucide-react';
import { useKuisioner } from './KuisionerContext';

const FAKTOR_LABELS = [
  'Keterlibatan Masyarakat (F1)',
  'Tradisi Budaya (F2)',
  'Kesadaran Masyarakat (F3)',
  'Biaya (F4)',
  'Permintaan Pasar (F5)',
  'Kerangka Peraturan (F6)',
  'Validasi Keamanan (F7)',
  'Internet of Things (IoT) (F8)',
  'Ketahanan Sensor (F9)'
];

const FAKTOR_CODES = FAKTOR_LABELS.map((_, i) => `F${i + 1}`);

const COLOR_SCALE = [
  { value: 0, color: '#1a237e', bgColor: '#c5cae9', label: 'Tidak ada' },
  { value: 1, color: '#4dd0e1', bgColor: '#b2ebf2', label: 'Berpengaruh rendah' },
  { value: 2, color: '#ffd54f', bgColor: '#fff9c4', label: 'Berpengaruh sedang' },
  { value: 3, color: '#fb8c00', bgColor: '#ffe0b2', label: 'Berpengaruh tinggi' },
  { value: 4, color: '#ef5350', bgColor: '#ffcdd2', label: 'Sangat berpengaruh' },
];

const directMatrix = [
  [0, 2.5, 1.8, 3.2, 2.0, 1.5, 2.3, 1.2, 0.8],
  [1.8, 0, 2.5, 2.8, 1.5, 2.2, 1.8, 1.0, 0.5],
  [2.2, 2.8, 0, 2.5, 1.8, 1.5, 2.0, 1.2, 0.7],
  [3.0, 2.5, 2.2, 0, 3.5, 2.0, 1.8, 2.5, 1.5],
  [2.0, 1.8, 1.5, 3.2, 0, 2.5, 1.5, 2.0, 1.0],
  [1.5, 2.0, 1.8, 2.2, 2.8, 0, 3.0, 1.8, 1.2],
  [2.3, 1.8, 2.0, 1.5, 1.8, 3.2, 0, 2.2, 1.5],
  [1.2, 1.0, 1.5, 2.5, 2.0, 1.8, 2.0, 0, 2.8],
  [0.8, 0.5, 0.7, 1.5, 1.0, 1.2, 1.5, 2.5, 0],
];

const totalMatrix = directMatrix.map(row => row.map(val => (val * 0.35).toFixed(3)));

const factorCalculations = [
  { faktor: 'F1', d: 15.30, r: 15.08, dr: 30.38, drDiff: 0.22, category: 'Cause' },
  { faktor: 'F2', d: 14.60, r: 14.90, dr: 29.50, drDiff: -0.30, category: 'Effect' },
  { faktor: 'F3', d: 14.50, r: 15.20, dr: 29.70, drDiff: -0.70, category: 'Effect' },
  { faktor: 'F4', d: 19.00, r: 17.70, dr: 36.70, drDiff: 1.30, category: 'Cause' },
  { faktor: 'F5', d: 15.80, r: 16.60, dr: 32.40, drDiff: -0.80, category: 'Effect' },
  { faktor: 'F6', d: 16.00, r: 16.10, dr: 32.10, drDiff: -0.10, category: 'Effect' },
  { faktor: 'F7', d: 15.30, r: 15.80, dr: 31.10, drDiff: -0.50, category: 'Effect' },
  { faktor: 'F8', d: 14.00, r: 15.40, dr: 29.40, drDiff: -1.40, category: 'Effect' },
  { faktor: 'F9', d: 10.50, r: 8.20, dr: 18.70, drDiff: 2.30, category: 'Cause' },
];

const topInfluences = [
  { faktor: 'Biaya (F4)', nilai: 3.5, type: 'highest' },
  { faktor: 'Kerangka Peraturan (F6)', nilai: 3.2, type: 'second' },
  { faktor: 'Keterlibatan Masyarakat (F1)', nilai: 3.2, type: 'third' },
];

function getCellColor(value) {
  if (value === 0) return 'bg-gray-100';
  if (value <= 1) return 'bg-[#c5cae9]';
  if (value <= 2) return 'bg-[#b2ebf2]';
  if (value <= 3) return 'bg-[#fff9c4]';
  if (value <= 3.5) return 'bg-[#ffe0b2]';
  return 'bg-[#ffcdd2]';
}

function getCategoryBadge(category) {
  if (category === 'Cause') {
    return 'bg-green-100 text-green-800 border-green-200';
  }
  return 'bg-orange-100 text-orange-800 border-orange-200';
}

export default function AnalisisDematel() {
  const { getAverageMatrix, hasData, respondentCount } = useKuisioner();
  
  const averageMatrix = getAverageMatrix();
  
  if (!hasData) {
    return (
      <div className="p-6 font-sans">
        <Header />
        <NoDataMessage />
        <NavigationBar />
      </div>
    );
  }

  return (
    <div className="p-6 font-sans">
      <Header respondentCount={respondentCount} />
      <Legend />
      <MatrixSection averageMatrix={averageMatrix} />
      <CalculationTable averageMatrix={averageMatrix} />
      <NavigationBar />
    </div>
  );
}

function NoDataMessage() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-12 text-center">
        <ClipboardList size={48} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Belum ada data kuesioner untuk dianalisis</h2>
        <p className="text-gray-500 mb-6">
          Silakan isi dan simpan kuesioner terlebih dahulu di menu Kuisioner DEMATEL.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg">
          <Info size={18} />
          <span className="text-sm">Petunjuk: Isi minimal 1 kuisioner untuk melihat hasil analisis</span>
        </div>
      </div>
    </div>
  );
}

function Header({ respondentCount = 0 }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900">Analisis DEMATEL</h1>
      <p className="text-gray-500 mt-1">
        Hasil analisis sebab-akibat berdasarkan pengolahan kuisioner DEMATEL menggunakan metode DEMATEL
      </p>
      {respondentCount > 0 && (
        <p className="text-sm text-green-600 mt-1">
          Data dari {respondentCount} responden (nilai rata-rata)
        </p>
      )}
    </div>
  );
}

function Legend() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6">
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-sm font-medium text-gray-700">Skala Warna:</span>
        {COLOR_SCALE.map((scale) => (
          <div key={scale.value} className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: scale.color }}
            >
              {scale.value}
            </div>
            <span className="text-xs text-gray-600">{scale.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MatrixSection({ averageMatrix }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <DirectMatrixCard matrix={averageMatrix} />
      <TotalMatrixCard matrix={averageMatrix} />
    </div>
  );
}

function DirectMatrixCard({ matrix }) {
  const displayMatrix = matrix || directMatrix;
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-[#1a237e] to-[#3949ab] px-5 py-3">
        <h2 className="text-sm font-semibold" style={{ color: '#ffffff' }}>Matriks Hubungan Langsung (Direct Relation Matrix)</h2>
        <p className="text-xs mt-0.5" style={{ color: '#ffffff' }}>Nilai rata-rata dari kuesioner pakar</p>
      </div>
      <div className="overflow-x-auto p-4">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-[#1a237e] text-white">
              <th className="px-2 py-2 text-center font-medium">Faktor</th>
              {FAKTOR_CODES.map((code) => (
                <th key={code} className="px-1 py-2 text-center font-medium">{code}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayMatrix.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td className="px-2 py-2 bg-[#1a237e] text-white text-center font-medium">
                  {FAKTOR_CODES[rowIndex]}
                </td>
                {row.map((value, colIndex) => (
                  <td
                    key={colIndex}
                    className={`px-1 py-2 text-center border border-gray-100 ${getCellColor(value)}`}
                  >
                    {typeof value === 'number' ? value.toFixed(1) : value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TotalMatrixCard({ matrix }) {
  const displayMatrix = matrix || totalMatrix;
  const rowTotals = displayMatrix.map(row => row.reduce((a, b) => a + parseFloat(b || 0), 0).toFixed(3));
  const grandTotal = rowTotals.reduce((a, b) => a + parseFloat(b), 0).toFixed(3);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-[#1a237e] to-[#3949ab] px-5 py-3">
        <h2 className="text-sm font-semibold" style={{ color: '#ffffff' }}>Matriks Total Pengaruh (Total Relation Matrix)</h2>
        <p className="text-xs mt-0.5" style={{ color: '#ffffff' }}>Hasil perhitungan normalisasi</p>
      </div>
      <div className="overflow-x-auto p-4">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-[#1a237e] text-white">
              <th className="px-2 py-2 text-center font-medium">Faktor</th>
              {FAKTOR_CODES.map((code) => (
                <th key={code} className="px-1 py-2 text-center font-medium">{code}</th>
              ))}
              <th className="px-1 py-2 text-center font-medium bg-[#0d1642]">Total</th>
            </tr>
          </thead>
          <tbody>
            {displayMatrix.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td className="px-2 py-2 bg-[#1a237e] text-white text-center font-medium">
                  {FAKTOR_CODES[rowIndex]}
                </td>
                {row.map((value, colIndex) => (
                  <td
                    key={colIndex}
                    className={`px-1 py-2 text-center border border-gray-100 ${parseFloat(value) > 0.5 ? 'bg-blue-50' : 'bg-white'}`}
                  >
                    {value}
                  </td>
                ))}
                <td className="px-1 py-2 text-center border border-gray-100 bg-gray-50 font-medium">
                  {rowTotals[rowIndex]}
                </td>
              </tr>
            ))}
            <tr className="bg-[#0d1642] text-white">
              <td colSpan={10} className="px-2 py-2 text-center font-medium">Total</td>
              <td className="px-1 py-2 text-center font-medium">{grandTotal}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CalculationTable({ averageMatrix }) {
  const calculations = calculateFactorFromMatrix(averageMatrix || directMatrix);
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div className="lg:col-span-2">
        <FactorCalculationCard calculations={calculations} />
      </div>
      <div className="space-y-6">
        <InsightPanel calculations={calculations} />
        <InspectionPanel />
      </div>
    </div>
  );
}

function calculateFactorFromMatrix(matrix) {
  if (!matrix || matrix.length === 0) {
    return factorCalculations;
  }
  
  const n = matrix.length;
  const calculations = [];
  
  for (let i = 0; i < n; i++) {
    let d = 0;
    let r = 0;
    
    for (let j = 0; j < n; j++) {
      if (i !== j) {
        d += matrix[i][j] || 0;
        r += matrix[j][i] || 0;
      }
    }
    
    const dr = d + r;
    const drDiff = d - r;
    const category = drDiff > 0 ? 'Cause' : 'Effect';
    
    calculations.push({
      faktor: `F${i + 1}`,
      d: parseFloat(d.toFixed(2)),
      r: parseFloat(r.toFixed(2)),
      dr: parseFloat(dr.toFixed(2)),
      drDiff: parseFloat(drDiff.toFixed(2)),
      category: category
    });
  }
  
  return calculations;
}

function FactorCalculationCard({ calculations }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-[#1a237e] to-[#3949ab] px-5 py-3">
        <h2 className="text-sm font-semibold" style={{ color: '#ffffff' }}>Perhitungan Faktor Cause & Effect</h2>
        <p className="text-xs mt-0.5" style={{ color: '#ffffff' }}>Nilai D, R, D+R, D-R dan kategori faktor</p>
      </div>
      <div className="overflow-x-auto p-4">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-3 py-2 text-left font-medium text-gray-600">Faktor</th>
              <th className="px-3 py-2 text-center font-medium text-gray-600">D (Dispatching)</th>
              <th className="px-3 py-2 text-center font-medium text-gray-600">R (Receiving)</th>
              <th className="px-3 py-2 text-center font-medium text-gray-600">D+R</th>
              <th className="px-3 py-2 text-center font-medium text-gray-600">D-R</th>
              <th className="px-3 py-2 text-center font-medium text-gray-600">Kategori</th>
            </tr>
          </thead>
          <tbody>
            {calculations.map((calc, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-3 py-2 font-medium text-gray-900">
                  {FAKTOR_LABELS[index]?.split(' (')[0] || calc.faktor} ({calc.faktor})
                </td>
                <td className="px-3 py-2 text-center text-gray-700">{calc.d.toFixed(2)}</td>
                <td className="px-3 py-2 text-center text-gray-700">{calc.r.toFixed(2)}</td>
                <td className="px-3 py-2 text-center font-medium text-gray-900">{calc.dr.toFixed(2)}</td>
                <td className="px-3 py-2 text-center">
                  <span className={`inline-flex items-center gap-1 ${calc.drDiff > 0 ? 'text-green-600' : calc.drDiff < 0 ? 'text-red-600' : 'text-gray-600'}`}>
                    {calc.drDiff > 0 ? <ArrowUpRight size={12} /> : calc.drDiff < 0 ? <ArrowDownRight size={12} /> : <Minus size={12} />}
                    {Math.abs(calc.drDiff).toFixed(2)}
                  </span>
                </td>
                <td className="px-3 py-2 text-center">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${getCategoryBadge(calc.category)}`}>
                    {calc.category === 'Cause' ? 'Penyebab' : 'Akibat'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InsightPanel({ calculations }) {
  const topFactors = calculations
    .sort((a, b) => b.d - a.d)
    .slice(0, 3);
    
  const causeFactors = calculations.filter(c => c.category === 'Cause').map(c => c.faktor).join(', ');

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <BarChart3 size={16} />
          Insight
        </h3>
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-600 mb-3">Pengaruh faktor tertinggi:</p>
        <div className="space-y-2">
          {topFactors.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                  index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-400'
                }`}>
                  {index + 1}
                </div>
                <span className="text-sm text-gray-700">{FAKTOR_LABELS[index]?.split(' (')[0] || item.faktor} ({item.faktor})</span>
              </div>
              <span className="text-sm font-medium text-gray-900">{item.d.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
          <p className="text-xs text-green-800">
            <strong>Faktor Cause:</strong> {causeFactors || '-'} memiliki nilai D-R positif, berarti berpengaruh terhadap faktor lain.
          </p>
        </div>
      </div>
    </div>
  );
}

function InspectionPanel() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-4 py-3">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <Eye size={16} />
          Inspeksi Manual
        </h3>
      </div>
      <div className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <Info size={18} className="text-purple-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-gray-600">
            Kalibrasi matriks secara manual dapat dilakukan untuk menyesuaikan nilai threshold atau memperbaiki inkonsistensi data.
          </p>
        </div>
        <div className="space-y-2">
          <button className="w-full flex items-center justify-center gap-2 bg-[#1a237e] hover:bg-[#0d1642] text-white px-4 py-2 rounded-lg text-sm transition-colors">
            <Download size={16} />
            Kalibrasi Ulang
          </button>
          <button className="w-full flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg border border-gray-200 text-sm transition-colors">
            <Eye size={16} />
            Lihat Detail
          </button>
        </div>
      </div>
    </div>
  );
}

function NavigationBar() {
  return (
    <div className="bg-[#1a237e] rounded-xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <FileText size={20} className="text-white" />
        <span className="text-white font-medium">Selanjutnya: Visualisasi</span>
      </div>
      <div className="flex gap-3">
        <button className="flex items-center gap-2 bg-white hover:bg-gray-100 text-[#1a237e] px-4 py-2 rounded-lg transition-colors">
          <FileText size={18} />
          <span className="font-medium">Daftar Kuesioner</span>
        </button>
        <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
          <span className="font-medium">Lanjut</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}