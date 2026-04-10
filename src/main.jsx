import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { router } from './route/Route'
import { RouterProvider } from "react-router/dom";
import ErrorPage from './pages/errorPage/ErrorPage';
import ContextProvider from './context/ContextProvider';
import { ToastContainer} from 'react-toastify';




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContextProvider>
    <RouterProvider router={router} />
      <ToastContainer />
    </ContextProvider>
  </StrictMode>,
)
