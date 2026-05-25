import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { DashboardProvider } from './DashboardContext'
import { KuisionerProvider } from './KuisionerContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DashboardProvider>
      <KuisionerProvider>
        <App />
      </KuisionerProvider>
    </DashboardProvider>
  </StrictMode>,
)
