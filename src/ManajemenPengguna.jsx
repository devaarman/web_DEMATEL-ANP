import { useState } from 'react';
import {
  Users,
  UserCog,
  UserRound,
  Landmark,
  GraduationCap,
  Search,
  Filter,
  MoreVertical,
  Plus,
  Shield,
  Clock,
  Leaf,
  Briefcase,
  Settings,
  Activity,
  Building2,
} from 'lucide-react';

const roleStats = [
  { role: 'Total Pengguna', count: 16, icon: Users, color: 'bg-slate-600' },
  { role: 'Admin', count: 1, icon: Shield, color: 'bg-blue-600' },
  { role: 'Petambak Garam', count: 3, icon: Leaf, color: 'bg-purple-600' },
  { role: 'Penyuluh', count: 3, icon: GraduationCap, color: 'bg-orange-600' },
  { role: 'Pakar', count: 3, icon: UserRound, color: 'bg-red-600' },
  { role: 'Instansi Pemerintah', count: 3, icon: Building2, color: 'bg-amber-700' },
  { role: 'Paraktisi', count: 3, icon: Briefcase, color: 'bg-pink-600' },
];

const users = [
  {
    id: 1,
    name: 'Deva',
    role: 'Admin',
    status: 'Aktif',
    lastActive: '2026-04-21 10:30',
    avatar: 'D',
  },
  {
    id: 2,
    name: 'Akhmad Fadlillah',
    role: 'Petambak Garam',
    status: 'Aktif',
    lastActive: '2026-04-20 14:20',
    avatar: 'AF',
  },
  {
    id: 3,
    name: 'Abdul Aziz',
    role: 'Penyuluh',
    status: 'Aktif',
    lastActive: '2026-04-19 09:15',
    avatar: 'AA',
  },
  {
    id: 4,
    name: 'Alex',
    role: 'Pakar',
    status: 'Aktif',
    lastActive: '2026-04-21 08:45',
    avatar: 'A',
  },
  {
    id: 5,
    name: 'Luthfie A',
    role: 'Instansi Pemerintah',
    status: 'Aktif',
    lastActive: '2026-04-18 16:00',
    avatar: 'LA',
  },
  {
    id: 6,
    name: 'Moh. Arif',
    role: 'Paraktisi',
    status: 'Nonaktif',
    lastActive: '2026-04-15 11:30',
    avatar: 'MA',
  },
  {
    id: 7,
    name: 'Hadi',
    role: 'Petambak Garam',
    status: 'Nonaktif',
    lastActive: '2026-04-15 11:30',
    avatar: 'H',
  },
  {
    id: 8,
    name: 'Tutik',
    role: 'Penyuluh',
    status: 'Nonaktif',
    lastActive: '2026-04-15 11:30',
    avatar: 'T',
  },
  {
    id: 9,
    name: 'Riadi',
    role: 'Pakar',
    status: 'Nonaktif',
    lastActive: '2026-04-15 11:30',
    avatar: 'R',
  },
  {
    id: 10,
    name: 'Agus Suyono',
    role: 'Instansi Pemerintah',
    status: 'Nonaktif',
    lastActive: '2026-04-15 11:30',
    avatar: 'AS',
  },
  {
    id: 11,
    name: 'Soleh',
    role: 'Paraktisi',
    status: 'Aktif',
    lastActive: '2026-04-21 07:00',
    avatar: 'S',
  },
  {
    id: 12,
    name: 'Agung',
    role: 'Petambak Garam',
    status: 'Aktif',
    lastActive: '2026-04-20 13:00',
    avatar: 'A',
  },
  {
    id: 13,
    name: 'Ekawati',
    role: 'Penyuluh',
    status: 'Nonaktif',
    lastActive: '2026-04-15 11:30',
    avatar: 'E',
  },
  {
    id: 14,
    name: 'Hendri',
    role: 'Pakar',
    status: 'Nonaktif',
    lastActive: '2026-04-15 11:30',
    avatar: 'H',
  },
  {
    id: 15,
    name: 'Budi Cahyono, S.Pi',
    role: 'Instansi Pemerintah',
    status: 'Nonaktif',
    lastActive: '2026-04-15 11:30',
    avatar: 'BC',
  },
  {
    id: 16,
    name: 'Didin',
    role: 'Paraktisi',
    status: 'Nonaktif',
    lastActive: '2026-04-15 11:30',
    avatar: 'D',
  },
];

const rolePermissions = [
  { role: 'Admin', description: 'Akses penuh ke semua fitur sistem, pengelolaan pengguna, dan pengaturan' },
  { role: 'Petambak Garam', description: 'Mengisi kuisioner, melihat hasil analisis, dan memberikan penilaian' },
  { role: 'Penyuluh', description: 'Membimbing petambak, mengisi kuesioner, dan melihat laporan' },
  { role: 'Pakar', description: 'Mengisi kuesionerDEMATEL&ANP, validasi data, dan analisis hasil' },
  { role: 'Instansi Pemerintah', description: 'Melihat laporan analisis dan memantau data lintas wilayah' },
  { role: 'Paraktisi', description: 'Mengisi kuesioner, memberikan konsultasi, dan melihat hasil' },
];

const activities = [
  { user: 'Admin', action: 'menambahkan pengguna baru', target: 'Hendri', time: '5 hari yang lalu' },
  { user: 'Pakar', action: 'mengisi kuesioner', target: '', time: '6 hari yang lalu' },
  { user: 'Admin', action: 'mengubah peran', target: 'Agung menjadi Petambak Garam', time: '2 hari yang lalu' },
];

const roleBadgeColors = {
  'Admin': 'bg-blue-100 text-blue-800 border-blue-200',
  'Petambak Garam': 'bg-purple-100 text-purple-800 border-purple-200',
  'Penyuluh': 'bg-orange-100 text-orange-800 border-orange-200',
  'Pakar': 'bg-red-100 text-red-800 border-red-200',
  'Instansi Pemerintah': 'bg-amber-100 text-amber-800 border-amber-200',
  'Paraktisi': 'bg-pink-100 text-pink-800 border-pink-200',
};

const roleIconColors = {
  'Admin': 'bg-blue-500',
  'Petambak Garam': 'bg-purple-500',
  'Penyuluh': 'bg-orange-500',
  'Pakar': 'bg-red-500',
  'Instansi Pemerintah': 'bg-amber-600',
  'Paraktisi': 'bg-pink-500',
};

export default function ManajemenPengguna() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('Semua Peran');
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'Semua Peran' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'Semua Status' || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSelectAll = () => {
    if (selectedUsers.length === paginatedUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(paginatedUsers.map(u => u.id));
    }
  };

  const toggleSelectUser = (id) => {
    if (selectedUsers.includes(id)) {
      setSelectedUsers(selectedUsers.filter(u => u !== id));
    } else {
      setSelectedUsers([...selectedUsers, id]);
    }
  };

  return (
    <div className="p-6 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Manajemen Pengguna</h1>
          <p className="text-gray-500 mt-1">Kelola hak akses, peran, dan aktivitas pengguna dalam sistem DEMATEL-ANP</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Plus size={18} />
          <span className="font-medium">Tambah Pengguna</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="overflow-x-auto pb-2 mb-6 -mx-6 px-6">
        <div className="flex gap-3 min-w-max">
          {roleStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 min-w-[160px] flex-shrink-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 font-medium">{stat.role}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-0.5">{stat.count}</p>
                  </div>
                  <div className={`${stat.color} p-2.5 rounded-xl flex items-center justify-center`}>
                    <Icon size={18} className="text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nama atau email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>Semua Peran</option>
            <option>Admin</option>
            <option>Petambak Garam</option>
            <option>Penyuluh</option>
            <option>Pakar</option>
            <option>Instansi Pemerintah</option>
            <option>Paraktisi</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === paginatedUsers.length && paginatedUsers.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300"
                  />
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Nama</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Peran</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Terakhir Aktif</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => toggleSelectUser(user.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${roleIconColors[user.role]}`}>
                        {user.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${roleBadgeColors[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.status === 'Aktif' 
                        ? 'bg-green-100 text-green-800 border-green-200' 
                        : 'bg-gray-100 text-gray-800 border-gray-200'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{user.lastActive}</td>
                  <td className="px-4 py-3">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical size={18} className="text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Menampilkan {(currentPage - 1) * itemsPerPage + 1} hingga {Math.min(currentPage * itemsPerPage, filteredUsers.length)} dari {filteredUsers.length} hasil
          </p>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section - Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Roles & Permissions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Settings size={20} className="text-blue-600" />
            Peran & Hak Akses
          </h2>
          <div className="space-y-4">
            {rolePermissions.map((perm, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    index === 0 ? 'bg-blue-500' :
                    index === 1 ? 'bg-purple-500' :
                    index === 2 ? 'bg-orange-500' :
                    index === 3 ? 'bg-red-500' :
                    index === 4 ? 'bg-amber-600' : 'bg-pink-500'
                  }`}>
                    {index === 0 && <Shield size={20} className="text-white" />}
                    {index === 1 && <Leaf size={20} className="text-white" />}
                    {index === 2 && <GraduationCap size={20} className="text-white" />}
                    {index === 3 && <UserRound size={20} className="text-white" />}
                    {index === 4 && <Building2 size={20} className="text-white" />}
                    {index === 5 && <Briefcase size={20} className="text-white" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{perm.role}</p>
                    <p className="text-sm text-gray-500">{perm.description}</p>
                  </div>
                </div>
                <button className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors">
                  Kelola
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Clock size={20} className="text-blue-600" />
            Aktivitas Terbaru
          </h2>
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Activity size={16} className="text-blue-600" />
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
    </div>
  );
}