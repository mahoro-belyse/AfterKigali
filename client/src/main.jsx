import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/fredoka/500.css'
import '@fontsource/fredoka/600.css'
import '@fontsource/figtree/400.css'
import '@fontsource/figtree/600.css'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { PlanProvider } from './context/PlanContext.jsx'
import { ClubsProvider } from './context/ClubsContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ClubsProvider>
    <AuthProvider>
      <PlanProvider>
      <App />
      </PlanProvider>
    </AuthProvider>
    </ClubsProvider>
    </BrowserRouter>
  </StrictMode>,
)
