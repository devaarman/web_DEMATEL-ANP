import { useState } from 'react';
import {
  Target,
  Plus,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Edit2,
  Trash2,
  CheckSquare,
  MoreVertical,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';

const alternatives = [
  {
    id: 1,
    kode: 'A1',
    nama: 'Monitoring Produksi Berbasis IoT',
    deskripsi:
      'Pemanfaatan teknologi Internet of Things (IoT) untuk memantau kondisi produksi garam secara real-time dan meningkatkan efisiensi produksi.',
    status: 'Aktif',
    digunakan: 'Ya',
  },
  {
    id: 2,
    kode: 'A2',
    nama: 'Sistem Pendukung Keputusan (SPK)',
    deskripsi:
      'Sistem yang membantu pengambilan keputusan dalam menentukan strategi terbaik berdasarkan data dan analisis yang tersedia.',
    status: 'Aktif',
    digunakan: 'Ya',
  },
  {
    id: 3,
    kode: 'A3',
    nama: 'Penguatan Kapasitas Petambak',
    deskripsi:
      'Upaya meningkatkan kemampuan dan pengetahuan petambak garam dalam menerapkan teknologi dan manajemen modern.',
    status: 'Aktif',
    digunakan: 'Ya',
  },
  {
    id: 4,
    kode: 'A4',
    nama: 'Penguatan Tata Kelola & Kebijakan Digital',
    deskripsi:
      'Pengembangan tata kelola dan kebijakan berbasis digital untuk mendukung pengelolaan smart salt farming yang lebih efektif dan terintegrasi.',
    status: 'Aktif',
    digunakan: 'Ya',
  },
];

const stats = [
  {
    label: 'Total Strategi',
    value: 4,
    icon: Target,
    color: 'bg-blue-600',
    bgLight: 'bg-blue-50',
  },
  {
    label: 'Strategi Aktif',
    value: 4,
    icon: CheckCircle,
    color: 'bg-emerald-600',
    bgLight: 'bg-emerald-50',
  },
  {
    label: 'Strategi Nonaktif',
    value: 0,
    icon: XCircle,
    color: 'bg-red-600',
    bgLight: 'bg-red-50',
  },
  {
    label: 'Digunakan dalam Analisis',
    value: 4,
    icon: CheckSquare,
    color: 'bg-indigo-600',
    bgLight: 'bg-indigo-50',
  },
];

const donutData = [
  { label: 'Digunakan dalam Analisis', value: 4, color: '#4f46e5' },
  { label: 'Tidak Digunakan', value: 0, color: '#e5e7eb' },
];

const donutCircumference = 2 * Math.PI * 70;

export default function ManajemenAlternatifStrategi() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const filteredAlternatives = alternatives.filter((alt) => {
    const matchesSearch =
      alt.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alt.kode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alt.deskripsi.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === 'Semua Status' || alt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredAlternatives.length / itemsPerPage);
  const paginatedAlternatives = filteredAlternatives.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedRows.length === paginatedAlternatives.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedAlternatives.map((a) => a.id));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rid) => rid !== id) : [...prev, id]
    );
  };

  const donutUsedPercent = 100;
  const donutUsedDash = (donutUsedPercent / 100) * donutCircumference;
  const donutRemainingDash =
    donutCircumference - donutUsedDash;

  return (
    <div className="p-6 font-sans">
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Manajemen Alternatif Strategi
          </h1>
          <p className="text-gray-500 mt-1">
            Kelola dan kelola alternatif strategi Smart Salt Farming
          </p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Plus size={18} />
          <span className="font-medium">Tambah Strategi</span>
        </button>
      </div>

      {/* ── Statistik Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-semibold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-xl`}>
                  <Icon size={22} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Filter & Search ── */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Cari nama, kode, atau deskripsi strategi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option>Semua Status</option>
            <option>Aktif</option>
            <option>Nonaktif</option>
          </select>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
            <Filter size={18} />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* ── Data Tabel ── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={
                      selectedRows.length === paginatedAlternatives.length &&
                      paginatedAlternatives.length > 0
                    }
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300"
                  />
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  No
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Kode
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Nama Strategi
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Deskripsi
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Digunakan
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedAlternatives.map((alt) => (
                <tr
                  key={alt.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(alt.id)}
                      onChange={() => toggleSelectRow(alt.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-600">
                    {alt.id}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                      {alt.kode}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">{alt.nama}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-600 max-w-xs truncate">
                      {alt.deskripsi}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {alt.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                      {alt.digunakan}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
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

        {/* Pagination */}
        <div className="flex items-center justify-center px-4 py-3 border-t border-gray-200">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-9 h-9 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {page}
                </button>
              )
            )}
            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
              disabled={currentPage === totalPages}
              className="w-9 h-9 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>

      {/* ── Chart Section ── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Target size={20} className="text-indigo-600" />
            Visualisasi Status Strategi
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Ringkasan penggunaan alternatif strategi dalam analisis DEMATEL-ANP
          </p>
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 p-8">
          {/* Donut Chart */}
          <div className="relative">
            <svg width="220" height="220" viewBox="0 0 220 220">
              {/* Track */}
              <circle
                cx="110"
                cy="110"
                r="70"
                fill="none"
                stroke="#f3f4f6"
                strokeWidth="28"
              />
              {/* Used segment */}
              <circle
                cx="110"
                cy="110"
                r="70"
                fill="none"
                stroke="#4f46e5"
                strokeWidth="28"
                strokeDasharray={`${donutUsedDash} ${donutRemainingDash}`}
                strokeDashoffset={donutCircumference * 0.25}
                strokeLinecap="round"
                className="transition-all duration-700"
              />
              {/* Center text */}
              <text
                x="110"
                y="100"
                textAnchor="middle"
                fontSize="30"
                fontWeight="700"
                fill="#1e293b"
              >
                4
              </text>
              <text
                x="110"
                y="124"
                textAnchor="middle"
                fontSize="13"
                fill="#6b7280"
              >
                Total Strategi
              </text>
            </svg>
          </div>

          {/* Legend */}
          <div className="space-y-3 min-w-[200px]">
            {donutData.map((item, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  item.value > 0 ? 'bg-indigo-50' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-3.5 h-3.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-700">{item.label}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {item.value} ({Math.round((item.value / 4) * 100)}%)
                </span>
              </div>
            ))}
            <div className="mt-4 p-4 bg-indigo-50 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle size={18} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-indigo-800 font-medium">
                  100% dari 4 strategi digunakan dalam analisis DEMATEL-ANP
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Navigation Bar ── */}
      <div className="bg-blue-600 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CheckCircle size={20} className="text-white" />
          <span className="text-white font-medium">
            Selanjutnya: Manajemen Pakar
          </span>
        </div>
        <button className="flex items-center gap-2 bg-white hover:bg-gray-100 text-blue-600 px-4 py-2 rounded-lg transition-colors">
          <span className="font-medium">Lanjut</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
