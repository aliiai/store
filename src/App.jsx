import { useState } from 'react'
import './App.css'
import './index.css'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Product from './pages/Product'
import Contact from './pages/Contact'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
<Header/>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='about' element={<About/>}/>
  <Route path='products' element={<Products/>}/>
  <Route path='products/:id' element={<Product/>}/>
  <Route path='contact' element={<Contact/>}/>
</Routes>

{/* <Footer/> */}
    </>
  )
}

export default App
