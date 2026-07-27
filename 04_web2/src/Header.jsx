import React from 'react'
import { Link } from 'react-router-dom'
import { CiShoppingCart } from 'react-icons/ci'

export default function Header() {
    return (
        <>
            <div className="container-fluid text-bg-dark text-warning py-4 ">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col">
                            <h1>Rk Electric</h1>
                        </div>
                        <div className="col mt-3" style={{marginRight:'200px'}}>
                            <ul className=' d-flex list-unstyled justify-content-between gap-5'>
                                <li><Link className=' text-light text-decoration-none fs-3' to={'/'}>Home</Link></li>
                                <li><Link className=' text-light text-decoration-none fs-3' to={'Products'}>Product</Link></li>
                                <li><Link className=' text-light text-decoration-none fs-3' to={'contact'}>Contact</Link></li>
                            </ul>
                        </div>
                        <div className="col-1 ">
                            <Link className="text-warning text-decoration-none fs-1 p" >
                                <CiShoppingCart />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
