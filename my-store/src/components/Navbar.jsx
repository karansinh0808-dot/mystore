import React from 'react'
import { Link } from 'react-router-dom'
import { IoCartOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";



function Navbar({ cart }) {
    return (
        <>
            <nav className='bg-gray-200'>
                <div className="container flex">
                    <h1><Link className=' text-black text-decoration-none' to={'/'} >BLOOMSHOP</Link></h1>

                    <ul className='flex gap-7 mt-3'>

                        <li><Link className=' text-black text-decoration-none px-5' to={'/contact'} >CONTACT</Link></li>
                        <ul className='flex '>
                            <li> <CiSearch /></li>
                            <li>  <input type="text" placeholder='search products ' className='w-{300px} px-5' /></li>
                        </ul>
                        <li className='flex items-center gap-1'>
                            <Link to="/cart" className='text-black text-decoration-none flex items-center gap-1 px-5' >
                                <IoCartOutline />
                                <span>{cart.length}</span>
                            </Link>
                        </li>
                        <li >sign in</li>
                        <li>sign up</li>

                    </ul>
                </div>
            </nav>


        </>
    )
}

export default Navbar