import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import About from './pages/About.jsx'

import Hello from './pages/Hello.jsx'
import MainApp from './pages/Reels.jsx'
import ReelsList from './components/reels-list.jsx'
import Login from './pages/Login.jsx'
import Reels from './pages/Reels.jsx'
import Expert from './pages/Expert.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Expert/>
  </StrictMode>,
  
)
