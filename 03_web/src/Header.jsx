import React from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { CiShoppingCart } from 'react-icons/ci'
function Header(Cart) {
  

  return (
    <>
      <nav className="navbar bg-white shadow-sm sticky-top py-3">
        <div className="container">
          <Link to={'/'} className="navbar-brand fs-3 fw-bold border border-warning p-2 " >
            BLOOM<span className="text-warning">SHOP</span>
          </Link>

          <Link to={'/'} className="text-dark text-decoration-none fs-5">
            Home
          </Link>

          <Link to={'/Product'} className="text-dark text-decoration-none fs-5">
            Product
          </Link>

          <Link className="text-dark text-decoration-none fs-7" to={'/contact'}>
            Contact
          </Link>

          <div className="w-30 d-none d-lg-block">

            <input
              type="text"
              className="form-control "
              placeholder="Search product..."
            />
          </div>


          <Link className="text-dark text-decoration-none fs-4" to={'/cart'}  >
            <CiShoppingCart></CiShoppingCart>
            <span>{Cart.length}</span>
          </Link>

          <div className="d-flex align-items-center gap-4">

            <button className="btn">Sign In</button>

            <button className="btn btn-warning rounded-pill px-4">
              Sign Up
            </button>
          </div>
        </div>
      </nav>

    </>
  )
}

export default Header