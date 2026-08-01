import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted variable Inter — no external font request. Subsets are split by
// unicode-range, so browsers only download the Latin file for this content.
import '@fontsource-variable/inter'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
