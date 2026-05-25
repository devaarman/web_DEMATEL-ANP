import { useState } from 'react';
import {
  UserRound,
  UserCheck,
  UserX,
  BarChart,
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  ChevronRight,
  FileText,
  Download,
  ClipboardList,
  CheckCircle,
  Clock,
} from 'lucide-react';

const experts = [
  {
    id: 1,
    nama: 'Alex',
    institusi: 'Kabupaten Pamekasan',
    aktivitasTerakhir: '2026-04-17 14:30',
    peran: 'Pakar',
    status: 'Valid',
    kuesionerSelesai: 9,
    kuesionerTotal: 9,
  },
  {
    id: 2,
    nama: 'Riadi',
    institusi: 'Kabupaten Sumenep',
    aktivitasTerakhir: '2026-04-18 10:15',
    peran: 'Pakar',
    status: 'Valid',
    kuesionerSelesai: 9,
    kuesionerTotal: 9,
  },
  {
    id: 3,
    nama: 'Hendri',
    institusi: 'Kabupaten Sampang',
    aktivitasTerakhir: '2026-04-15 16:45',
    peran: 'Draft',
    status: 'Draft',
    kuesionerSelesai: 9,
    kuesionerTotal: 9,
  },
];

const activities = [
  { user: 'alex', action: 'menyelesaikan kuesioner', target: 'DEMATEL ronde 2', time: '2 jam yang lalu' },
  { user: 'Hendri', action: 'menyelesaikan kuisioner', target: 'ANP', time: '5 jam yang lalu' },
  { user: 'Admin', action: 'menambahkan pakar baru', target: 'Ir. Ahmad Wijaya', time: '1 hari yang lalu' },
  { user: 'Admin', action: 'memvalidasi kriteria', target: 'pakar', time: '2 hari yang lalu' },
];

const selectionCriteria = [
  'Minimal pengalaman 2 tahun di bidang produksi garam atau industri terkait',
  'Pendidikan minimal S1 di bidang Teknik Kimia, Akuakultur, atau Ilmu Kelautan',
  'Memiliki pengetahuan tentang metodologi DEMATEL dan ANP',
  'Bersedia mengisi kuisioner secara online minimal 3 ronde',
  'Aktif dalam komunitas pergaringan nasional',
  'Mendapat rekomendasi dari institusi terakreditasi',
];

export default function ManajemenPakar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('Semua Peran');
  const [sortOrder, setSortOrder] = useState('Terbaru');

  return (
    <div className="p-6 font-sans">
      <Header />
      <Statistics />
      <FilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        roleFilter={roleFilter}
        setRoleFilter={setRoleFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      <ExpertsTable data={experts} />
      <BottomSection />
      <NavigationBar />
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Manajemen Pakar</h1>
        <p className="text-gray-500 mt-1">
          Kelola daftar dan peran pakar yang terlibat dalam sistem DEMATEL-ANP
        </p>
      </div>
      <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
        <Plus size={18} />
        <span className="font-medium">Tambah Pakar</span>
      </button>
    </div>
  );
}

function Statistics() {
  const stats = [
    { label: 'Total Pakar', value: 15, icon: UserRound, color: 'bg-blue-500' },
    { label: 'Pakar Aktif', value: 15, icon: UserCheck, color: 'bg-emerald-500' },
    { label: 'Pakar Nonaktif', value: 0, icon: UserX, color: 'bg-red-500' },
    { label: 'Status Analisis', value: 'Menunggu', icon: BarChart, color: 'bg-amber-500', suffix: 'Perangkingan' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">
                  {stat.value}
                  {stat.suffix && <span className="text-sm font-normal text-gray-400 ml-1">{stat.suffix}</span>}
                </p>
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

function FilterBar({ searchTerm, setSearchTerm, roleFilter, setRoleFilter, sortOrder, setSortOrder }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama atau institusi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        >
          <option>Semua Peran</option>
          <option>Pakar</option>
          <option>Draft</option>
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

function ExpertsTable({ data }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">No</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Nama</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Aktivitas Terakhir</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Peran</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Kuesioner</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((expert, index) => (
              <tr key={expert.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-500">{index + 1}</td>
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-gray-900">{expert.nama}</p>
                    <p className="text-sm text-gray-500">{expert.institusi}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-500">{expert.aktivitasTerakhir}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                    expert.status === 'Valid'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                  }`}>
                    {expert.peran}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <ProgressCircle
                      completed={expert.kuesionerSelesai}
                      total={expert.kuesionerTotal}
                    />
                    <span className="text-sm text-gray-600">
                      {expert.kuesionerSelesai}/{expert.kuesionerTotal}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit2 size={16} className="text-blue-600" />
                    </button>
                    <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProgressCircle({ completed, total }) {
  const percentage = (completed / total) * 100;
  const color = percentage === 100 ? 'text-emerald-500' : percentage >= 50 ? 'text-amber-500' : 'text-red-500';
  
  return (
    <div className="relative w-8 h-8 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
        <circle
          cx="18"
          cy="18"
          r="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-gray-200"
        />
        <circle
          cx="18"
          cy="18"
          r="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray={`${percentage} 100`}
          strokeLinecap="round"
          className={color}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`text-xs font-medium ${color}`}>{completed}</span>
      </div>
    </div>
  );
}

function BottomSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <CriteriaCard />
      <ActivityCard />
    </div>
  );
}

function CriteriaCard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <CheckCircle size={20} />
          Kriteria Seleksi Pakar
        </h2>
        <p className="text-blue-100 text-sm mt-1">Syarat minimal menjadi pakar dalam sistem</p>
      </div>
      <div className="p-5">
        <ul className="space-y-3">
          {selectionCriteria.map((criteria, index) => (
            <li key={index} className="flex items-start gap-3">
              <CheckCircle size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-600">{criteria}</span>
            </li>
          ))}
        </ul>
        <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
            <Download size={18} />
            <span className="font-medium">Eksport Data Pakar</span>
          </button>
          <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg border border-gray-200 transition-colors">
            <ClipboardList size={18} />
            <span className="font-medium">Daftar Kuisioner</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ActivityCard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-5 py-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Clock size={20} />
          Aktivitas Terbaru
        </h2>
        <p className="text-purple-100 text-sm mt-1">Log aktivitas pakar</p>
      </div>
      <div className="p-5">
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <FileText size={16} className="text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">{activity.user}</span> {activity.action}{' '}
                  <span className="font-medium text-blue-600">{activity.target}</span>
                </p>
                <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function NavigationBar() {
  return (
    <div className="bg-blue-600 rounded-xl p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <FileText size={20} className="text-white" />
        <span className="text-white font-medium">Selanjutnya: Perangkingan Alternatif</span>
      </div>
      <button className="flex items-center gap-2 bg-white hover:bg-gray-100 text-blue-600 px-4 py-2 rounded-lg transition-colors">
        <span className="font-medium">Lanjut</span>
        <ChevronRight size={18} />
      </button>
    </div>
  );
}