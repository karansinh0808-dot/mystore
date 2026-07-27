import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaRegArrowAltCircleLeft } from 'react-icons/fa'
import allData from './Card'

export default function Productsdetails() {

    let location = useLocation()

    let currentId = location.pathname.split('/')[2]

    let currentData = allData.filter((v, i) => v.id == currentId)[0]

    return (
        <>
            <div className="container mt-5 mb-5" >
                <div className="row " >
                    <Link className='pb-5 fs-4' to={`/Products/`}><FaRegArrowAltCircleLeft /></Link>
                    <div className="col"  >
                        <img src={currentData.image} alt="" height={'400'} width={'500'} />
                    </div>

                    <div className="col my-5" >
                        <h1 >{currentData.name}</h1>
                        <h3 className='mt-4'>${currentData.price}</h3>
                        <p className='mt-4'>{currentData.description}</p>


                        <div className='col'>
                            <div className="btn btn-warning mx-5 mt-5 w-25 ">ADD CART</div>
                            <div className="btn btn-success w-25 mt-5">BUY</div>
                        </div>
                    </div>

                </div>
            </div>

        </>
    )
}
