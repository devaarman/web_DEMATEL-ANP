import { useState } from 'react'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import Dashboard from './Dashboard'
import ManajemenPengguna from './ManajemenPengguna'
import ManajemenFaktorKriteria from './ManajemenFaktorKriteria'
import ManajemenAlternatifStrategi from './ManajemenAlternatifStrategi'
import ManajemenPakar from './ManajemenPakar'
import KuisionerDematel from './KuisionerDematel'
import KuisionerANP from './KuisionerANP'
import AnalisisDematel from './AnalisisDematel'
import AnalisisANP from './AnalisisANP'
import VisualisasiDematel from './VisualisasiDematel'
import IntegrasiDematelAnp from './IntegrasiDematelAnp'
import PerangkinganStrategi from './PerangkinganStrategi'
import { KuisionerANPProvider } from './KuisionerANPContext'
import './index.css'

const pageComponents = {
  'Dashboard': Dashboard,
  'Manajemen Pengguna': ManajemenPengguna,
  'Manajemen Faktor & Kriteria': ManajemenFaktorKriteria,
  'Manajemen Alternatif Strategi': ManajemenAlternatifStrategi,
  'Manajemen Pakar': ManajemenPakar,
  'Kuisioner DEMATEL': KuisionerDematel,
  'Kuisioner ANP': KuisionerANP,
  'Analisis DEMATEL': AnalisisDematel,
  'Analisis ANP': AnalisisANP,
  'Visualisasi DEMATEL': VisualisasiDematel,
  'Integrasi DEMATEL-ANP': IntegrasiDematelAnp,
  'Perangkingan Strategi': PerangkinganStrategi,
}

function App() {
  const [currentPage, setCurrentPage] = useState('Dashboard')

  const PageComponent = pageComponents[currentPage]

  return (
    <KuisionerANPProvider>
      <div style={{ display: 'flex', minHeight: '100vh', width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
        <Sidebar onMenuChange={setCurrentPage} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', overflow: 'hidden' }}>
          <TopBar currentPage={currentPage} />
          <main style={{ flex: 1, padding: '24px', overflowY: 'auto', overflowX: 'hidden' }}>
            {PageComponent
              ? <PageComponent />
              : (
                <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
                  <h1 style={{ fontSize: '24px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>{currentPage}</h1>
                  <p style={{ color: '#6b7280' }}>Halaman ini sedang dalam pengembangan.</p>
                </div>
              )}
          </main>
        </div>
      </div>
    </KuisionerANPProvider>
  )
}

export default App
