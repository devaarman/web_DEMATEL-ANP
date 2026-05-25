import { useState } from 'react';
import {
  Scale,
  Target,
  Search,
  Filter,
  Plus,
  ChevronRight,
} from 'lucide-react';

const faktorData = [
  { id: 1, nama: 'Faktor A - Sosial', deskripsi: 'Kesiapan dan partisipasi masyarakat.' },
  { id: 2, nama: 'Faktor B - Ekonomi', deskripsi: 'Pengaruh nilai dan tradisi lokal.' },
  { id: 3, nama: 'Faktor C - Kebijakan', deskripsi: 'Biaya dan keuntungan usaha.' },
  { id: 4, nama: 'Faktor D - Teknologi', deskripsi: 'Pemanfaatan teknologi produksi.' },
];

const kriteriaData = [
  { id: 1, nama: 'K1 - Keterlibatan Masyarakat', faktor: 'Faktor A' },
  { id: 2, nama: 'K2 - Tradisi Budaya', faktor: 'Faktor A' },
  { id: 3, nama: 'K3 - Kesadaran Masyarakat', faktor: 'Faktor A' },
  { id: 4, nama: 'K4 - Biaya', faktor: 'Faktor B' },
  { id: 5, nama: 'K5 - Permintaan Pasar', faktor: 'Faktor B' },
  { id: 6, nama: 'K6 - Kerangka Peraturan', faktor: 'Faktor C' },
  { id: 7, nama: 'K7 - Validasi Keamanan', faktor: 'Faktor C' },
  { id: 8, nama: 'K8 - Internet of Things (IoT)', faktor: 'Faktor D' },
  { id: 9, nama: 'K9 - Ketahanan Sensor', faktor: 'Faktor D' },
];

export default function ManajemenFaktorKriteria() {
  const [searchTerm, setSearchTerm] = useState('');
  const [faktorFilter, setFaktorFilter] = useState('Semua Faktor');
  const [sortOrder, setSortOrder] = useState('Terbaru');

  return (
    <div className="p-6 font-sans">
      <Header />
      <Statistics 
        faktorCount={faktorData.length}
        kriteriaCount={kriteriaData.length}
      />
      <FilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        faktorFilter={faktorFilter}
        setFaktorFilter={setFaktorFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      <MainContent />
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Manajemen Faktor & Kriteria</h1>
        <p className="text-gray-500 mt-1">
          Faktor dan Kriteria dalam Tata Kelola Pergaraman Cerdas
        </p>
      </div>
      <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
        <Plus size={18} />
        <span className="font-medium">Tambah Faktor</span>
      </button>
    </div>
  );
}

function Statistics({ faktorCount, kriteriaCount }) {
  const stats = [
    { label: 'Jumlah Faktor', value: faktorCount, icon: Scale, color: 'bg-blue-500' },
    { label: 'Jumlah Kriteria', value: kriteriaCount, icon: Target, color: 'bg-emerald-500' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 max-w-xl">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-3xl font-semibold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-xl`}>
                <Icon size={24} className="text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function FilterBar({ searchTerm, setSearchTerm, faktorFilter, setFaktorFilter, sortOrder, setSortOrder }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari faktor atau kriteria..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <select
          value={faktorFilter}
          onChange={(e) => setFaktorFilter(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option>Semua Faktor</option>
          <option>Faktor A - Sosial</option>
          <option>Faktor B - Ekonomi</option>
          <option>Faktor C - Kebijakan</option>
          <option>Faktor D - Teknologi</option>
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option>Terbaru</option>
          <option>Terlama</option>
          <option>A-Z</option>
          <option>Z-A</option>
        </select>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Filter size={18} />
          <span>Filter</span>
        </button>
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FaktorCard data={faktorData} />
      <KriteriaCard data={kriteriaData} />
    </div>
  );
}

function FaktorCard({ data }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-4">
        <h2 className="text-lg font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <Scale size={20} />
          Daftar Faktor
        </h2>
        <p className="text-sm mt-1" style={{ color: '#ffffff' }}>{data.length} faktor terdaftar</p>
      </div>
      <div className="p-4">
        <div className="space-y-3">
          {data.map((faktor, index) => (
            <FaktorItem key={faktor.id} faktor={faktor} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FaktorItem({ faktor, index }) {
  return (
    <div className="group flex items-center justify-between p-3 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center text-white font-semibold text-sm">
          {String.fromCharCode(65 + index)}
        </div>
        <div>
          <p className="font-medium text-gray-900 text-sm">{faktor.nama}</p>
          <p className="text-xs text-gray-500">{faktor.deskripsi}</p>
        </div>
      </div>
      <ChevronRight size={18} className="text-gray-400 group-hover:text-blue-500 transition-colors" />
    </div>
  );
}

function KriteriaCard({ data }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 px-5 py-4">
        <h2 className="text-lg font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <Target size={20} />
          Daftar Kriteria
        </h2>
        <p className="text-sm mt-1" style={{ color: '#ffffff' }}>{data.length} kriteria terdaftar</p>
      </div>
      <div className="p-4">
        <div className="space-y-3">
          {data.map((kriteria, index) => (
            <KriteriaItem key={kriteria.id} kriteria={kriteria} />
          ))}
        </div>
      </div>
    </div>
  );
}

function KriteriaItem({ kriteria }) {
  return (
    <div className="group flex items-center justify-between p-3 bg-gray-50 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-semibold text-xs">
          K{kriteria.id}
        </div>
        <p className="font-medium text-gray-900 text-sm">{kriteria.nama}</p>
      </div>
      <div className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">
        {kriteria.faktor.split(' - ')[0]}
      </div>
    </div>
  );
}

