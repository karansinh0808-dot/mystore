import React from 'react'
import { useOutletContext } from 'react-router-dom'
import { IoCartOutline } from "react-icons/io5";
import Lastpage from './Lastpage';
import { allUserData } from './Card1details';


function Home() {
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

            <section className='bg-gray-100'>

                <div className="container text-center font-bold pt-30">
                    <h1 className='text-warning'>Step Into Style</h1>
                    <h5 className='font-light pb-20 '>Discover our latest collection of premium sneakers <br /> — comfort, design, and performance in every pair.</h5>

                    <div className="row gap-5 ">
                        {
                allUserData.map((v, i) => {
                                return (


                                    <div className='col justify-center' key={i}>

                                        <div className="card" style={{ width: "20rem" }}>
                                            <img src={v.image} className="card-img-top img-fluid" alt="..." />
                                            <div className="card-body text-start">
                                                <p className="card-title">{v.title}</p>

                                                <h3>{v.prise}</h3>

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
                                            </div>
                                        </div>
                                    </div>

                                )
                            })
                        }
                    </div>
                </div>
            </section>
            <Lastpage />
        </>
    )
}

export default Home

