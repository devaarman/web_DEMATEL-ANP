import { createContext, useContext, useState, useCallback } from 'react';

const KuisionerContext = createContext(null);

export function KuisionerProvider({ children }) {
  const [allResponses, setAllResponses] = useState([]);
  const [respondentCount, setRespondentCount] = useState(0);

  const addResponse = useCallback((matrix) => {
    const newResponse = {
      id: respondentCount + 1,
      matrix: matrix,
      timestamp: new Date().toISOString(),
    };
    setAllResponses(prev => [...prev, newResponse]);
    setRespondentCount(prev => prev + 1);
  }, [respondentCount]);

  const getAverageMatrix = useCallback(() => {
    if (allResponses.length === 0) return null;

    const matrixSize = allResponses[0].matrix.length;
    const avgMatrix = [];

    for (let i = 0; i < matrixSize; i++) {
      const row = [];
      for (let j = 0; j < matrixSize; j++) {
        let sum = 0;
        let count = 0;
        
        for (const response of allResponses) {
          if (response.matrix[i] && response.matrix[i][j] !== null) {
            sum += response.matrix[i][j];
            count++;
          }
        }
        
        row.push(count > 0 ? sum / count : 0);
      }
      avgMatrix.push(row);
    }

    return avgMatrix;
  }, [allResponses]);

  const clearAllResponses = useCallback(() => {
    setAllResponses([]);
    setRespondentCount(0);
  }, []);

  const value = {
    allResponses,
    respondentCount,
    addResponse,
    getAverageMatrix,
    clearAllResponses,
    hasData: allResponses.length > 0,
  };

  return (
    <KuisionerContext.Provider value={value}>
      {children}
    </KuisionerContext.Provider>
  );
}

export function useKuisioner() {
  const context = useContext(KuisionerContext);
  if (!context) {
    throw new Error('useKuisioner must be used within a KuisionerProvider');
  }
  return context;
}

export default KuisionerContext;