import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './components/Home'
import MovieDetails from './components/MovieDetails'
import Layout from './components/Layout'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/vidsift/:id" element={<MovieDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
