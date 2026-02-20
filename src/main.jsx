import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import hola from './hola.jsx'
import Segundo from './Segundo.jsx'
import Tercer from './Tercer.jsx'
import TercerPR from './tercerpr.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <hola />
    <Segundo />
    <Tercer />
    {/* componente importado que muestra la lista de bancos */}
    <TercerPR />
  </StrictMode>,
)
