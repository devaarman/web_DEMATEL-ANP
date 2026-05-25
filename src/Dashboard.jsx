import {
  Users,
  Scale,
  ClipboardList,
  BarChart3,
  Trophy,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Lightbulb,
  FileText,
} from 'lucide-react';
import { useDashboard } from './DashboardContext';

const quickLinks = [
  { id: 'manajemen-pengguna', label: 'Manajemen Pengguna', icon: Users, color: 'bg-blue-500' },
  { id: 'faktor-kriteria', label: 'Manajemen Faktor', icon: Scale, color: 'bg-emerald-500' },
  { id: 'kuisioner-dematel', label: 'Kuisioner', icon: ClipboardList, color: 'bg-amber-500' },
  { id: 'analisis-dematel', label: 'Analisis', icon: BarChart3, color: 'bg-purple-500' },
  { id: 'perangkingan', label: 'Perangkingan', icon: Trophy, color: 'bg-pink-500' },
];

export default function Dashboard() {
  const { userStats, factorStats, kuisionerStats, analisisStats, rankingStats } = useDashboard();

  return (
    <div className="p-6 font-sans">
      <Header />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UserSummaryCard userStats={userStats} />
        <FactorSummaryCard factorStats={factorStats} />
        <KuisionerStatusCard kuisionerStats={kuisionerStats} />
        <AnalisisSummaryCard analisisStats={analisisStats} />
        <RankingCard rankingStats={rankingStats} />
        <QuickLinksCard />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p className="text-gray-500 mt-1">Rangkuman sistem DEMATEL-ANP</p>
    </div>
  );
}

function UserSummaryCard({ userStats }) {
  const roleColors = {
    Admin: 'bg-blue-100 text-blue-700',
    'Petambak Garam': 'bg-purple-100 text-purple-700',
    Penyuluh: 'bg-orange-100 text-orange-700',
    Pakar: 'bg-red-100 text-red-700',
    'Instansi Pemerintah': 'bg-amber-100 text-amber-700',
    Paraktisi: 'bg-pink-100 text-pink-700',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-4">
        <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <Users size={18} />
          Rangkuman Manajemen
        </h2>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
          <div>
            <p className="text-xs text-gray-500">Total Pengguna</p>
            <p className="text-3xl font-bold text-gray-900">{userStats.total}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Aktif</p>
            <p className="text-lg font-semibold text-green-600">{userStats.total}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(userStats.roles).map(([role, count]) => (
            <div key={role} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
              <span className={`text-xs px-2 py-1 rounded-full ${roleColors[role] || 'bg-gray-100 text-gray-700'}`}>
                {role.split(' ')[0]}
              </span>
              <span className="text-sm font-semibold text-gray-900">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FactorSummaryCard({ factorStats }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 px-5 py-4">
        <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <Scale size={18} />
          Faktor & Kriteria
        </h2>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-xl">
            <p className="text-2xl font-bold text-blue-700">{factorStats.faktorCount}</p>
            <p className="text-xs text-gray-600 mt-1">Faktor</p>
          </div>
          <div className="text-center p-3 bg-emerald-50 rounded-xl">
            <p className="text-2xl font-bold text-emerald-700">{factorStats.kriteriaCount}</p>
            <p className="text-xs text-gray-600 mt-1">Kriteria</p>
          </div>
          <div className="text-center p-3 bg-amber-50 rounded-xl">
            <p className="text-2xl font-bold text-amber-700">{factorStats.alternatifCount}</p>
            <p className="text-xs text-gray-600 mt-1">Alternatif</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function KuisionerStatusCard({ kuisionerStats }) {
  const progress = (kuisionerStats.collected / kuisionerStats.required) * 100;
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 px-5 py-4">
        <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <ClipboardList size={18} />
          Status Kuisioner
        </h2>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-600">Kuisioner Terkumpul</span>
          <span className="text-lg font-bold text-gray-900">
            {kuisionerStats.collected} <span className="text-gray-400">/</span> {kuisionerStats.required}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
          <div
            className="bg-amber-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            kuisionerStats.status === 'Selesai' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
          }`}>
            {kuisionerStats.status}
          </span>
          {kuisionerStats.lastUpdate && (
            <span className="text-xs text-gray-400">
              Update: {new Date(kuisionerStats.lastUpdate).toLocaleDateString('id-ID')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function AnalisisSummaryCard({ analisisStats }) {
  const { mainCauses = [], mainEffects = [] } = analisisStats;
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-5 py-4">
        <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <BarChart3 size={18} />
          Analisis DEMATEL
        </h2>
      </div>
      <div className="p-5">
        {mainCauses.length > 0 ? (
          <>
            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-2">Faktor Penyebab Utama:</p>
              <div className="space-y-2">
                {mainCauses.map((cause, i) => (
                  <div key={cause.faktor} className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold">
                        {i + 1}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{cause.faktor}</span>
                    </div>
                    <span className="text-sm font-semibold text-green-700 flex items-center gap-1">
                      <TrendingUp size={14} />
                      {cause.drDiff?.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-2">Faktor Akibat Utama:</p>
              <div className="space-y-2">
                {mainEffects.slice(0, 2).map((effect, i) => (
                  <div key={effect.faktor} className="flex items-center justify-between p-2 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">
                        {i + 1}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{effect.faktor}</span>
                    </div>
                    <span className="text-sm font-semibold text-red-700 flex items-center gap-1">
                      <TrendingDown size={14} />
                      {Math.abs(effect.drDiff)?.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <Target size={40} className="mx-auto text-gray-300 mb-3" />
            <p className="text-sm text-gray-500">Belum ada data analisis</p>
            <p className="text-xs text-gray-400">Isi kuisioner terlebih dahulu</p>
          </div>
        )}
      </div>
    </div>
  );
}

function RankingCard({ rankingStats }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-pink-600 to-pink-700 px-5 py-4">
        <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <Trophy size={18} />
          Perangkingan Strategi
        </h2>
      </div>
      <div className="p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 text-xs font-medium text-gray-500">Rank</th>
              <th className="text-left py-2 text-xs font-medium text-gray-500">Strategi</th>
              <th className="text-right py-2 text-xs font-medium text-gray-500">Skor</th>
              <th className="text-right py-2 text-xs font-medium text-gray-500">Perubahan</th>
            </tr>
          </thead>
          <tbody>
            {rankingStats.strategies.map((strategy) => (
              <tr key={strategy.rank} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                    strategy.rank === 1 ? 'bg-yellow-500' : strategy.rank === 2 ? 'bg-gray-400' : 'bg-orange-400'
                  }`}>
                    {strategy.rank}
                  </div>
                </td>
                <td className="py-3 font-medium text-gray-900">{strategy.nama}</td>
                <td className="py-3 text-right font-semibold text-gray-900">{(strategy.skor * 100).toFixed(0)}%</td>
                <td className="py-3 text-right">
                  <span className={`flex items-center justify-end gap-1 ${
                    strategy.perubahan.startsWith('+') ? 'text-green-600' : strategy.perubahan.startsWith('-') ? 'text-red-600' : 'text-gray-400'
                  }`}>
                    {strategy.perubahan.startsWith('+') ? <ArrowUpRight size={12} /> : strategy.perubahan.startsWith('-') ? <ArrowDownRight size={12} /> : <Minus size={12} />}
                    {strategy.perubahan}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
            {rankingStats.status}
          </span>
        </div>
      </div>
    </div>
  );
}

function QuickLinksCard() {
  const handleClick = (menuId) => {
    console.log('Navigate to:', menuId);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-slate-600 to-slate-700 px-5 py-4">
        <h2 className="text-sm font-semibold flex items-center gap-2" style={{ color: '#ffffff' }}>
          <Lightbulb size={18} />
          Navigasi Cepat
        </h2>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => handleClick(link.id)}
                className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className={`${link.color} p-2 rounded-lg`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{link.label}</span>
                </div>
                <ChevronRight size={18} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}