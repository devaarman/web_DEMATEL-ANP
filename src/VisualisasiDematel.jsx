import { useState, useEffect } from 'react';
import {
  BarChart3,
  FileText,
  ChevronRight,
  Info,
  Target,
  TrendingUp,
  TrendingDown,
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
  'Ketahanan Sensor (F9)',
];

export default function VisualisasiDematel() {
  const { getAverageMatrix, hasData } = useKuisioner();
  const [matrix, setMatrix] = useState(null);
  const [calculations, setCalculations] = useState([]);
  const [threshold, setThreshold] = useState(0);

  useEffect(() => {
    if (hasData) {
      const avgMatrix = getAverageMatrix();
      setMatrix(avgMatrix);
      
      const n = avgMatrix.length;
      const calc = [];
      
      for (let i = 0; i < n; i++) {
        let d = 0;
        let r = 0;
        for (let j = 0; j < n; j++) {
          if (i !== j) {
            d += avgMatrix[i][j] || 0;
            r += avgMatrix[j][i] || 0;
          }
        }
        calc.push({
          faktor: `F${i + 1}`,
          nama: FAKTOR_LABELS[i],
          d: parseFloat(d.toFixed(3)),
          r: parseFloat(r.toFixed(3)),
          dr: parseFloat((d + r).toFixed(3)),
          drDiff: parseFloat((d - r).toFixed(3)),
        });
      }
      setCalculations(calc);
    }
  }, [hasData, getAverageMatrix]);

  useEffect(() => {
    if (matrix) {
      let sum = 0;
      let count = 0;
      for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
          if (i !== j) {
            sum += matrix[i][j];
            count++;
          }
        }
      }
      const mean = sum / count;
      const dynamicThreshold = Math.max(mean * 0.5, 0.3);
      setThreshold(dynamicThreshold);
    }
  }, [matrix]);

  if (!hasData || !matrix || calculations.length === 0) {
    return (
      <div className="p-6 font-sans">
        <Header />
        <NoDataMessage />
        <NavigationBar />
      </div>
    );
  }

  const maxDR = Math.max(...calculations.map(c => c.dr));
  const minDR = Math.min(...calculations.map(c => c.dr));
  const maxDiff = Math.max(...calculations.map(c => Math.abs(c.drDiff)));
  
  const getCoordinates = (calc) => {
    const x = ((calc.dr - minDR) / (maxDR - minDR || 1)) * 80 + 10;
    const y = 50 - ((calc.drDiff + maxDiff) / (2 * maxDiff || 1)) * 80;
    return { x, y };
  };

  const getFactorColor = (index) => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#6366f1'];
    return colors[index % colors.length];
  };

  const mainCause = calculations.reduce((max, curr) => 
    curr.drDiff > max.drDiff ? curr : max, calculations[0]
  );

  return (
    <div className="p-6 font-sans">
      <Header />
      <ImpactRelationMap 
        calculations={calculations} 
        matrix={matrix}
        threshold={threshold}
        getCoordinates={getCoordinates}
        getFactorColor={getFactorColor}
        mainCause={mainCause}
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <DecisionValuesTable calculations={calculations} matrix={matrix} />
        <InsightPanel calculations={calculations} threshold={threshold} />
      </div>
      <NavigationBar />
    </div>
  );
}

function Header() {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900">Visualisasi DEMATEL</h1>
      <p className="text-gray-500 mt-1">
        Impact Relation Map - Diagram hubungan sebab-akibat antar faktor
      </p>
    </div>
  );
}

function NoDataMessage() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
      <Target size={48} className="mx-auto text-gray-300 mb-4" />
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        Data analisis belum tersedia
      </h2>
      <p className="text-gray-500 mb-6">
        Silakan selesaikan pengisian kuesioner dan proses analisis terlebih dahulu.
      </p>
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg">
        <Info size={18} />
        <span className="text-sm">Petunjuk: Kunjungi menu Analisis DEMATEL untuk memproses data</span>
      </div>
    </div>
  );
}

function ImpactRelationMap({ calculations, matrix, threshold, getCoordinates, getFactorColor, mainCause }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-violet-600 to-violet-700 px-5 py-4">
        <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <BarChart3 size={18} />
          Impact Relation Map
        </h2>
        <p className="text-xs mt-1" style={{ color: '#ffffff' }}>
          Visualisasi hubungan antar faktor berdasarkan nilai D+R (Horizontal) dan D-R (Vertical)
        </p>
      </div>
      <div className="p-6">
        <svg viewBox="0 0 400 400" className="w-full h-auto max-h-[500px] border border-gray-100 rounded-lg bg-gray-50">
          <defs>
            {/* Single sharp arrowhead marker */}
            <marker
              id="arrowhead"
              markerWidth="12"
              markerHeight="12"
              refX="10"
              refY="6"
              orient="auto"
            >
              <polygon points="0 0, 12 6, 0 12" fill="#4b5563" />
            </marker>
          </defs>
          
          {/* Grid lines */}
          <line x1="50" y1="200" x2="350" y2="200" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4" />
          <line x1="200" y1="50" x2="200" y2="350" stroke="#e5e7eb" strokeWidth="1" strokeDasharray="4" />
          
          {/* Axis labels */}
          <text x="200" y="380" textAnchor="middle" fontSize="11" fill="#6b7280" fontWeight="500">D+R (Prominence)</text>
          <text x="25" y="200" textAnchor="middle" fontSize="11" fill="#6b7280" fontWeight="500" transform="rotate(-90, 25, 200)">D-R (Relation)</text>
          
          {/* Edges (arrows with labels) - only above threshold */}
          {matrix.map((row, i) => 
            row.map((value, j) => {
              if (i === j || value <= threshold) return null;
              
              const from = getCoordinates(calculations[i]);
              const to = getCoordinates(calculations[j]);
              
              // Calculate midpoint for label
              const midX = (from.x + to.x) / 2 * 4;
              const midY = (from.y + to.y) / 2 * 4;
              
              return (
                <g key={`${i}-${j}`}>
                  {/* Arrow line - thin and clean */}
                  <line
                    x1={from.x * 4}
                    y1={from.y * 4}
                    x2={(to.x * 4) - 10} // Stop at circle edge
                    y2={(to.y * 4) - 10}
                    stroke="#4b5563"
                    strokeWidth="1.5"
                    markerEnd="url(#arrowhead)"
                    opacity="0.7"
                  />
                  
                  {/* Value label with white background */}
                  <rect
                    x={midX - 8}
                    y={midY - 8}
                    width="16"
                    height="16"
                    rx="4"
                    fill="white"
                    stroke="#e5e7eb"
                    strokeWidth="0.5"
                    opacity="0.95"
                  />
                  <text
                    x={midX}
                    y={midY + 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="8"
                    fill="#374151"
                    fontWeight="600"
                  >
                    {value.toFixed(1)}
                  </text>
                </g>
              );
            })
          )}
          
          {/* Factor nodes */}
          {calculations.map((calc, index) => {
            const coords = getCoordinates(calc);
            const isMain = mainCause.faktor === calc.faktor;
            const color = getFactorColor(index);
            const radius = isMain ? 22 : 18;
            
            return (
              <g key={calc.faktor}>
                <circle
                  cx={coords.x * 4}
                  cy={coords.y * 4}
                  r={radius}
                  fill={color}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  className="cursor-pointer hover:opacity-90 transition-opacity"
                />
                
                {/* Factor code (F1, F2, etc) - above circle */}
                <text
                  x={coords.x * 4}
                  y={(coords.y * 4) - 10}
                  textAnchor="middle"
                  fontSize="9"
                  fill="white"
                  fontWeight="700"
                >
                  {calc.faktor}
                </text>
                
                {/* D-R value below circle */}
                <text
                  x={coords.x * 4}
                  y={(coords.y * 4) + radius + 8}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#1f2937"
                  fontWeight="600"
                >
                  {calc.drDiff > 0 ? '+' : ''}{calc.drDiff.toFixed(2)}
                </text>
                
                {isMain && (
                  <>
                    <text
                      x={coords.x * 4}
                      y={(coords.y * 4) + radius + 24}
                      textAnchor="middle"
                      fontSize="9"
                      fill="#059669"
                      fontWeight="700"
                    >
                      ★ PALING BERPENGARUH
                    </text>
                    {/* Subtle glow ring */}
                    <circle
                      cx={coords.x * 4}
                      cy={coords.y * 4}
                      r={radius + 4}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="1.5"
                      strokeDasharray="2 2"
                      opacity="0.5"
                    />
                  </>
                )}
              </g>
            );
          })}
        </svg>
        
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            <strong>Faktor paling berpengaruh:</strong> {mainCause?.nama} dengan nilai D-R = {mainCause?.drDiff?.toFixed(2)}
            {mainCause?.drDiff > 0 ? ' (Penyebab/Cause)' : ' (Akibat/Effect)'}
          </p>
          <p className="text-xs text-blue-600 mt-1">
            Threshold: {threshold.toFixed(3)} • Hanya hubungan dengan nilai &gt; threshold ditampilkan
          </p>
        </div>
      </div>
    </div>
  );
}

function DecisionValuesTable({ calculations, matrix }) {
  const [sortKey, setSortKey] = useState('dr');
  const [sortOrder, setSortOrder] = useState('desc');

  const sortedCalculations = [...calculations].sort((a, b) => {
    const valA = a[sortKey];
    const valB = b[sortKey];
    return sortOrder === 'asc' ? valA - valB : valB - valA;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-4">
        <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <Target size={18} />
          Nilai Keputusan
        </h2>
        <p className="text-xs mt-1" style={{ color: '#ffffff' }}>
          Detail nilai D, R, D+R, dan D-R untuk setiap faktor
        </p>
      </div>
      <div className="p-5">
        <div className="flex gap-2 mb-4">
          <button 
            onClick={() => { setSortKey('drDiff'); setSortOrder('desc'); }}
            className={`px-3 py-1 rounded text-xs ${sortKey === 'drDiff' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            Urutkan D-R
          </button>
          <button 
            onClick={() => { setSortKey('dr'); setSortOrder('desc'); }}
            className={`px-3 py-1 rounded text-xs ${sortKey === 'dr' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            Urutkan D+R
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-xs font-medium text-gray-500">Faktor</th>
                <th className="text-center py-2 text-xs font-medium text-gray-500">D</th>
                <th className="text-center py-2 text-xs font-medium text-gray-500">R</th>
                <th className="text-center py-2 text-xs font-medium text-gray-500">D+R</th>
                <th className="text-center py-2 text-xs font-medium text-gray-500">D-R</th>
                <th className="text-center py-2 text-xs font-medium text-gray-500">Kategori</th>
              </tr>
            </thead>
            <tbody>
              {sortedCalculations.map((calc, index) => (
                <tr key={calc.faktor} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 font-medium text-gray-900">
                    {calc.nama.split(' (')[0]} ({calc.faktor})
                  </td>
                  <td className="py-3 text-center text-gray-700">{calc.d.toFixed(3)}</td>
                  <td className="py-3 text-center text-gray-700">{calc.r.toFixed(3)}</td>
                  <td className="py-3 text-center font-semibold text-gray-900">{calc.dr.toFixed(3)}</td>
                  <td className="py-3 text-center">
                    <span className={`inline-flex items-center gap-1 ${calc.drDiff > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {calc.drDiff > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {Math.abs(calc.drDiff).toFixed(3)}
                    </span>
                  </td>
                  <td className="py-3 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      calc.drDiff > 0 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {calc.drDiff > 0 ? 'Penyebab' : 'Akibat'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function InsightPanel({ calculations, threshold }) {
  const causes = calculations.filter(c => c.drDiff > 0);
  const effects = calculations.filter(c => c.drDiff < 0);
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-5 py-4">
        <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <Info size={18} />
          Insight & Legenda
        </h2>
      </div>
      <div className="p-5 space-y-6">
        {/* Legend */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Skala Pengaruh</h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { val: 0, label: 'Tidak ada', color: '#e5e7eb' },
              { val: 1, label: 'Rendah', color: '#dbeafe' },
              { val: 2, label: 'Sedang', color: '#fef3c7' },
              { val: 3, label: 'Tinggi', color: '#fed7aa' },
              { val: 4, label: 'Sangat Tinggi', color: '#fecaca' },
            ].map((item) => (
              <div key={item.val} className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-sm border border-gray-300"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-gray-600">{item.val} - {item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Threshold info */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">Nilai Ambang (Threshold)</h3>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              Threshold: <span className="font-semibold">{threshold.toFixed(3)}</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Panah ditampilkan jika nilai pengaruh &gt; threshold
            </p>
          </div>
        </div>

        {/* Summary */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">Ringkasan</h3>
          <div className="space-y-2">
            <div className="p-3 bg-green-50 rounded-lg">
              <p className="text-xs text-green-800">
                <strong>Penyebab (Cause):</strong> {causes.length} faktor
              </p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <p className="text-xs text-red-800">
                <strong>Akibat (Effect):</strong> {effects.length} faktor
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavigationBar() {
  return (
    <div className="bg-[#1a237e] rounded-xl p-4 flex items-center justify-between mt-6">
      <div className="flex items-center gap-3">
        <FileText size={20} className="text-white" />
        <span className="text-white font-medium">Selanjutnya: Kuesioner ANP</span>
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