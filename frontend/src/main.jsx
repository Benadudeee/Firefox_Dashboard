import { createRoot } from 'react-dom/client'
import '../public/css/index.css'

import { BrowserRouter, Routes, Route } from "react-router"
import App from './pages/App.jsx'
import Settings from './pages/Settings.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
        <Route path="/" element={ <App /> } />
        <Route path="/settings" element={ <Settings /> } />
    </Routes>
  </BrowserRouter>,
)
