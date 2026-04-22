import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Memory from './rand';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Memory />
  </StrictMode>,
)
