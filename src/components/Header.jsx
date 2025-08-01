import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
 <nav className="navbar navbar-expand-lg bg-body-tertiary ">
  <div className="container-fluid">
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link to={'/'} className="nav-link active" aria-current="page" href="#">Home</Link>
        </li>
        <li className="nav-item">
          <Link to={'/about'} className="nav-link active" aria-current="page" href="#">About Us</Link>
        </li>
        <li className="nav-item">
          <Link to={'/products'} className="nav-link active" aria-current="page" href="#">Products</Link>
        </li>
        <li className="nav-item">
          <Link to={'/contact'} className="nav-link active" aria-current="page" href="#">Contact Us</Link>
        </li>
       
      </ul>
    </div>
  </div>
</nav>
  )
}
