import { createContext, useContext, useState, useEffect } from 'react';

const KuisionerANPContext = createContext();

export function useKuisionerANP() {
  const context = useContext(KuisionerANPContext);
  if (!context) {
    throw new Error('useKuisionerANP must be used within KuisionerANPProvider');
  }
  return context;
}

export function KuisionerANPProvider({ children }) {
  const [semuaJawaban, setSemuaJawaban] = useState(() => {
    try {
      const saved = localStorage.getItem('data_kuesioner_anp');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('data_kuesioner_anp', JSON.stringify(semuaJawaban));
  }, [semuaJawaban]);

  const tambahJawaban = (jawabanBaru) => {
    setSemuaJawaban(prev => [...prev, {
      id: Date.now(),
      jawaban: jawabanBaru.jawaban,
      submittedAt: new Date().toISOString()
    }]);
  };

  const hapusSemuaJawaban = () => {
    setSemuaJawaban([]);
  };

  const jumlahResponden = semuaJawaban.length;

  return (
    <KuisionerANPContext.Provider value={{
      semuaJawaban,
      tambahJawaban,
      hapusSemuaJawaban,
      jumlahResponden
    }}>
      {children}
    </KuisionerANPContext.Provider>
  );
}