import { useState } from 'react';
import {
  Plus,
  Info,
  Download,
  ClipboardList,
  ChevronRight,
  CheckCircle,
  Save,
  List,
  Check,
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

const COLOR_SCALE = [
  { value: 0, color: '#1a237e', bgColor: '#c5cae9', label: 'Tidak ada', textColor: '#ffffff' },
  { value: 1, color: '#4dd0e1', bgColor: '#b2ebf2', label: 'Berpengaruh rendah', textColor: '#1a237e' },
  { value: 2, color: '#ffd54f', bgColor: '#fff9c4', label: 'Berpengaruh sedang', textColor: '#1a237e' },
  { value: 3, color: '#fb8c00', bgColor: '#ffe0b2', label: 'Berpengaruh tinggi', textColor: '#ffffff' },
  { value: 4, color: '#ef5350', bgColor: '#ffcdd2', label: 'Sangat berpengaruh', textColor: '#ffffff' },
];

const selectionCriteria = [
  'Minimal pengalaman 2 tahun di bidang produksi garam',
  'Pendidikan minimal S1 di bidang terkait',
  'Memiliki pengetahuan metodologi DEMATEL',
  'Bersedia mengisi kuisioner minimal 3 ronde',
];

const defaultMatrix = FAKTOR_LABELS.map((_, rowIndex) =>
  FAKTOR_LABELS.map((_, colIndex) => (rowIndex === colIndex ? null : null))
);

export default function KuisionerDematel() {
  const [matrix, setMatrix] = useState(defaultMatrix);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [saveMessage, setSaveMessage] = useState('');
  
  const { addResponse, respondentCount } = useKuisioner();

  const handleValueChange = (row, col, value) => {
    const newMatrix = [...matrix];
    newMatrix[row][col] = value;
    setMatrix(newMatrix);
    setActiveDropdown(null);
  };

  const handleSave = () => {
    const hasEmptyCells = matrix.some((row, i) => 
      row.some((val, j) => i !== j && (val === null || val === undefined))
    );
    
    if (hasEmptyCells) {
      setSaveMessage('Mohon lengkapi semua sel sebelum menyimpan!');
      setTimeout(() => setSaveMessage(''), 3000);
      return;
    }

    addResponse(matrix);
    setMatrix(defaultMatrix);
    setSaveMessage(`Kuesioner berhasil disimpan! Total responden: ${respondentCount + 1}`);
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const getCellColor = (row, col) => {
    if (row === col) return 'bg-gray-100';
    const value = matrix[row][col];
    if (value === null || value === undefined) return 'bg-white';
    return COLOR_SCALE[value].bgColor;
  };

  const getCellTextColor = (row, col) => {
    if (row === col) return 'text-gray-400';
    const value = matrix[row][col];
    if (value === null || value === undefined) return 'text-gray-400';
    return COLOR_SCALE[value].textColor;
  };

  const getValueLabel = (value) => {
    if (value === null || value === undefined) return '-';
    return value;
  };

  return (
    <div className="p-6 font-sans">
      <Header respondentCount={respondentCount} />
      {saveMessage && (
        <div className={`mb-4 p-3 rounded-lg flex items-center gap-2 ${saveMessage.includes('berhasil') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {saveMessage.includes('berhasil') ? <Check size={18} /> : <Info size={18} />}
          <span className="text-sm font-medium">{saveMessage}</span>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <MatrixTable
            matrix={matrix}
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
            handleValueChange={handleValueChange}
            getCellColor={getCellColor}
            getCellTextColor={getCellTextColor}
            getValueLabel={getValueLabel}
          />
          <ActionButtons handleSave={handleSave} />
        </div>
        <div className="space-y-6">
          <SidebarRight />
        </div>
      </div>
    </div>
  );
}

function Header({ respondentCount = 0 }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Kuisioner DEMATEL</h1>
        <p className="text-gray-500 mt-1">
          Berikan penilaian hubungan antar faktor untuk analisis sebab-akibat menggunakan metode DEMATEL.
        </p>
        {respondentCount > 0 && (
          <p className="text-sm text-green-600 mt-1">
            {respondentCount} responden telah填写 kuisioner
          </p>
        )}
      </div>
      <button className="flex items-center gap-2 bg-[#1a237e] hover:bg-[#0d1642] text-white px-4 py-2 rounded-lg transition-colors">
        <Plus size={18} />
        <span className="font-medium">Tambah Pakar</span>
      </button>
    </div>
  );
}

function MatrixTable({
  matrix,
  activeDropdown,
  setActiveDropdown,
  handleValueChange,
  getCellColor,
  getCellTextColor,
  getValueLabel,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Seberapa besar pengaruh baris terhadap kolom?
        </label>
        <p className="text-xs text-gray-500">
          Pilih nilai 0-4 pada setiap sel perbandingan
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#1a237e] text-white">
              <th className="px-2 py-3 text-center text-sm font-medium">Faktor</th>
              {FAKTOR_LABELS.map((faktor, index) => (
                <th key={index} className="px-1 py-3 text-center text-xs font-medium min-w-[80px]" title={faktor}>
                  {`F${index + 1}`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FAKTOR_LABELS.map((rowFaktor, rowIndex) => (
              <tr key={rowIndex}>
                <td className="px-2 py-3 bg-[#1a237e] text-white text-center text-xs font-medium" title={rowFaktor}>
                  {rowFaktor.split(' (')[0]}
                </td>
                {FAKTOR_LABELS.map((_, colIndex) => (
                  <td
                    key={colIndex}
                    className={`px-2 py-2 text-center border-t border-gray-100 ${getCellColor(rowIndex, colIndex)}`}
                  >
                    {rowIndex === colIndex ? (
                      <span className="text-gray-400 font-medium">-</span>
                    ) : (
                      <div className="relative">
                        <MatrixCellButton
                          rowIndex={rowIndex}
                          colIndex={colIndex}
                          value={matrix[rowIndex][colIndex]}
                          activeDropdown={activeDropdown}
                          setActiveDropdown={setActiveDropdown}
                          handleValueChange={handleValueChange}
                          getValueLabel={getValueLabel}
                        />
                      </div>
                    )}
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

function ActionButtons({ handleSave }) {
  return (
    <div className="flex gap-3 mt-6">
      <button
        onClick={handleSave}
        className="flex items-center gap-2 bg-[#1a237e] hover:bg-[#0d1642] text-white px-6 py-3 rounded-lg transition-colors font-medium"
      >
        <Save size={18} />
        <span>Simpan Kuesioner</span>
      </button>
      <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-lg border border-gray-300 transition-colors font-medium">
        <List size={18} />
        <span>Daftar Kuesioner</span>
      </button>
    </div>
  );
}

function SidebarRight() {
  return (
    <div className="space-y-6">
      <PanduanPenilaian />
      <SkalaPenilaian />
      <KriteriaSeleksi />
    </div>
  );
}

function PanduanPenilaian() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-[#1a237e] to-[#3949ab] px-4 py-3">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <Info size={16} />
          Panduan Penilaian
        </h3>
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-600 leading-relaxed">
          Berikan penilaian pengaruh faktor baris <strong>terhadap</strong> faktor kolom dengan
          skala 0-4. Semakin besar nilai, semakin tinggi pengaruh faktor baris terhadap kolom.
        </p>
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2">
            <ChevronRight size={16} className="text-[#1a237e]" />
            <span className="text-sm text-gray-600">Nilai 0: Tidak ada pengaruh</span>
          </div>
          <div className="flex items-center gap-2">
            <ChevronRight size={16} className="text-[#1a237e]" />
            <span className="text-sm text-gray-600">Nilai 1-2: Pengaruh rendah-sedang</span>
          </div>
          <div className="flex items-center gap-2">
            <ChevronRight size={16} className="text-[#1a237e]" />
            <span className="text-sm text-gray-600">Nilai 3-4: Pengaruh tinggi-sangat tinggi</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SkalaPenilaian() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-[#1a237e] to-[#3949ab] px-4 py-3">
        <h3 className="text-sm font-semibold text-white">Skala Penilaian</h3>
      </div>
      <div className="p-4 space-y-3">
        {COLOR_SCALE.map((scale) => (
          <div key={scale.value} className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: scale.color }}
            >
              {scale.value}
            </div>
            <span className="text-sm text-gray-700">{scale.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function KriteriaSeleksi() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-[#1a237e] to-[#3949ab] px-4 py-3">
        <h3 className="text-sm font-semibold text-white">Kriteria Seleksi Pakar</h3>
      </div>
      <div className="p-4">
        <ul className="space-y-2">
          {selectionCriteria.map((criteria, index) => (
            <li key={index} className="flex items-start gap-2">
              <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-600">{criteria}</span>
            </li>
          ))}
        </ul>
        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
          <button className="flex items-center gap-1 bg-[#1a237e] hover:bg-[#0d1642] text-white px-3 py-2 rounded-lg text-sm transition-colors">
            <Download size={14} />
            <span>Eksport</span>
          </button>
          <button className="flex items-center gap-1 bg-white hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg text-sm border border-gray-200 transition-colors">
            <ClipboardList size={14} />
            <span>Kuisioner</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function MatrixCellButton({ rowIndex, colIndex, value, activeDropdown, setActiveDropdown, handleValueChange, getValueLabel }) {
  const cellKey = `${rowIndex}-${colIndex}`;
  const isActive = activeDropdown === cellKey;
  const hasValue = value !== null && value !== undefined;
  
  const bgColor = hasValue ? COLOR_SCALE[value].color : '#ffffff';
  const textColor = hasValue ? COLOR_SCALE[value].textColor : '#6b7280';
  const borderStyle = hasValue ? '2px solid transparent' : '2px dashed #d1d5db';
  const ringClass = hasValue ? '' : 'ring-2 ring-gray-300 ring-offset-2';

  return (
    <>
      <button
        onClick={() => setActiveDropdown(isActive ? null : cellKey)}
        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all cursor-pointer hover:scale-110 ${ringClass}`}
        style={{ backgroundColor: bgColor, color: textColor, border: borderStyle }}
      >
        {getValueLabel(value)}
      </button>
      {isActive && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-10 bg-white rounded-lg shadow-lg border border-gray-200 p-2 min-w-[140px]">
          <div className="grid grid-cols-1 gap-1">
            {[0, 1, 2, 3, 4].map((val) => (
              <button
                key={val}
                onClick={() => handleValueChange(rowIndex, colIndex, val)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: COLOR_SCALE[val].color }}
                >
                  {val}
                </div>
                <span className="text-sm text-gray-700">{COLOR_SCALE[val].label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}