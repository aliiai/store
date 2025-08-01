import React from 'react'
import HeroSection from '../components/homeComponents/HeroSection'
import ProductsSlider from '../components/homeComponents/ProductsSlider'
import Counter from '../components/Counter'
import AddOne from '../components/AddOne'
import RemoveOne from '../components/RemoveOne'
import ZeroCounter from '../components/ZeroCounter'

export default function Home() {
  return (
    <div>
        {/* <HeroSection/>
        <ProductsSlider/> */}

<Counter/>
<div className='d-flex'>
<AddOne/>
<RemoveOne/>
<ZeroCounter/>
</div>
        
    </div>
  )
}
