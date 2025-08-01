import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
// import ProductsProvider from '../src/context/ProductsContext'
import { BrowserRouter } from 'react-router-dom'
import ProductsProvider from './context/ProductsContext.jsx'
import CounterProvider from './context/CounterContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ProductsProvider>
      <CounterProvider>
    <App />
      </CounterProvider>
    </ProductsProvider>
    </BrowserRouter>
  </StrictMode>,
)
