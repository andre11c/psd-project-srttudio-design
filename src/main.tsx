import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/global.css'
import './styles/pages.css'

const hash = window.location.hash
if (hash.startsWith('#/')) {
  const next = hash.slice(1) + window.location.search
  window.history.replaceState(null, '', `${import.meta.env.BASE_URL.replace(/\/$/, '')}${next}`)
}

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename === '/' ? undefined : basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
