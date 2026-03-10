import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import FilterPage, { loader as filterLoader } from './FilterPage'
import './index.css'

// Inisialisasi React Router mode data
const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader: filterLoader, // Menyambungkan loader yang kita buat
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)