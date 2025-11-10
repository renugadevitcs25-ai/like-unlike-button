import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './one.css'
import App from './App.jsx'
import One from'./Components/One.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    {<One/>}
  </StrictMode>,
)
