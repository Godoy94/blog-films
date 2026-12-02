import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'

const root = document.getElementById('root')
if (!root) {
  throw new Error('Não encontrei o elemento #root.')
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
