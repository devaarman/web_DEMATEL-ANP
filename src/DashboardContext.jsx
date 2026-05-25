import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [userStats, setUserStats] = useState({
    total: 16,
    roles: {
      Admin: 1,
      'Petambak Garam': 3,
      Penyuluh: 3,
      Pakar: 3,
      'Instansi Pemerintah': 3,
      Paraktisi: 3,
    },
  });

  const [factorStats, setFactorStats] = useState({
    faktorCount: 9,
    kriteriaCount: 9,
    alternatifCount: 4,
  });

  const [kuisionerStats, setKuisionerStats] = useState({
    collected: 0,
    required: 3,
    status: 'Menunggu',
    lastUpdate: null,
  });

  const [analisisStats, setAnalisisStats] = useState({
    directMatrix: null,
    totalMatrix: null,
    calculations: [],
    mainCauses: [],
    mainEffects: [],
  });

  const [rankingStats, setRankingStats] = useState({
    strategies: [
      { rank: 1, nama: 'Strategi A - Monitoring IoT', skor: 0.85, perubahan: '+2' },
      { rank: 2, nama: 'Strategi C - Kapasitas Tambak', skor: 0.72, perubahan: '-1' },
      { rank: 3, nama: 'Strategi B - SPK', skor: 0.68, perubahan: '+1' },
      { rank: 4, nama: 'Strategi D - Tata Kelola Digital', skor: 0.55, perubahan: '-2' },
    ],
    status: 'Menunggu Integrasi',
  });

  const updateUserStats = useCallback((stats) => {
    setUserStats((prev) => ({ ...prev, ...stats }));
  }, []);

  const updateFactorStats = useCallback((stats) => {
    setFactorStats((prev) => ({ ...prev, ...stats }));
  }, []);

  const updateKuisionerStats = useCallback((stats) => {
    setKuisionerStats((prev) => ({ ...prev, ...stats, lastUpdate: new Date().toISOString() }));
  }, []);

  const updateAnalisisStats = useCallback((stats) => {
    setAnalisisStats((prev) => {
      const newStats = { ...prev, ...stats };
      if (stats.calculations) {
        newStats.mainCauses = stats.calculations
          .filter((c) => c.category === 'Cause' && c.drDiff > 0)
          .sort((a, b) => b.drDiff - a.drDiff)
          .slice(0, 3);
        newStats.mainEffects = stats.calculations
          .filter((c) => c.category === 'Effect' && c.drDiff < 0)
          .sort((a, b) => a.drDiff - b.drDiff)
          .slice(0, 3);
      }
      return newStats;
    });
  }, []);

  const updateRankingStats = useCallback((stats) => {
    setRankingStats((prev) => ({ ...prev, ...stats }));
  }, []);

  const value = useMemo(() => ({
    userStats,
    factorStats,
    kuisionerStats,
    analisisStats,
    rankingStats,
    updateUserStats,
    updateFactorStats,
    updateKuisionerStats,
    updateAnalisisStats,
    updateRankingStats,
  }), [userStats, factorStats, kuisionerStats, analisisStats, rankingStats]);

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}

export default DashboardContext;