import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RegisterPage from './presentation/pages/register-page'
import { ROUTES } from './application/router/routes'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path={ROUTES.register} element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
