// src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Import Bootstrap CSS (เพื่อให้ใช้ Class สวยๆ ได้)
import 'bootstrap/dist/css/bootstrap.min.css';

// Import HashRouter (สำหรับ GitHub Pages)
import { HashRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)