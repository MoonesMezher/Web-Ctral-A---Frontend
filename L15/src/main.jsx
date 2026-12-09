import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeContextProvider } from "./context/ThemeContext"
import { LanguageContextProvider } from './context/LanguageContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeContextProvider>
        <LanguageContextProvider>
          <App />
        </LanguageContextProvider>
      </ThemeContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
