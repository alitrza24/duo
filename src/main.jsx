import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import './styles/App.css'
import App from './app/App.jsx'
import { AuthProvider } from './app/providers/AuthProvider.jsx'
import { AccountProvider } from './app/providers/AccountProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <AccountProvider>
        <App />
      </AccountProvider>
    </AuthProvider>
  </StrictMode>,
)