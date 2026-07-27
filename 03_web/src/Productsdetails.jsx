import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { allData } from './Cards'
import { FaRegArrowAltCircleLeft } from 'react-icons/fa'


function Productsdetails() {


const { cart, setCart } = useOutletContext();
    const isAdded = (id) => {
        return cart.some((item) => item.id === id);
    }
    const addToCart = (item) => {

        const existingProduct = cart.find((product) => product.id === item.id);

        if (existingProduct) {

            const updatedCart = cart.map((product) =>
                product.id === item.id
                    ? { ...product, quantity: product.quantity + 1 }
                    : product
            );

            setCart(updatedCart);

        } else {

            setCart([...cart, { ...item, quantity: 1 }]);

        }
    }


    return (
        <>
            <div className="container mt-5">
                <div className="row ">
                    <Link className='pb-5 fs-4 ' to={`/product/`}><FaRegArrowAltCircleLeft /></Link>
                    <div className="col"  >
                        <img src={currentData.image} alt="" height={'400'} width={'500'} />
                    </div>

                    <div className="col my-5" >
                        <h1 >{currentData.name}</h1>
                        <h3 className='mt-4'>${currentData.price}</h3>
                        <p className='mt-4'>{currentData.decsription}</p>


                        <div className='col'>
                            <button
                                onClick={() => addToCart(v)}
                                className={`d-flex w-full rounded justify-center gap-3 btn ${isAdded(v.id) ? "btn-success" : "btn-warning"
                                    }`}
                            >
                                {
                                    isAdded(v.id) ? (
                                        <>
                                            <span>✔</span>
                                            <p className='text-l m-0'>ADDED TO CART</p>
                                        </>
                                    ) : (
                                        <>
                                            <IoCartOutline className='text-xl mt-1' />
                                            <p className='text-l m-0'>ADD TO CART</p>
                                        </>
                                    )
                                }
                            </button>
                            <div className="btn btn-success w-25 mt-5">BUY</div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Productsdetails