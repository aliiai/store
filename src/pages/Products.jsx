import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { ProductsContext } from '../context/ProductsContext';
export default function Products() {
const {Products} = useContext(ProductsContext)
  return (
    <div className='d-flex flex-wrap gap-5'>
      {Products.map((product)=> (
       <div className="card" style={{ width: '18rem' }}>
      <img src={product.image} className="card-img-top" height="300" alt={product.title} />
      <div className="card-body">
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text">Price : {product.price}</p>
<Link to={`${product.id}`}>
        <button className='btn btn-primary'> Read More</button>

</Link>    
  </div>
    </div>
      ))}

    </div>
  )
}
