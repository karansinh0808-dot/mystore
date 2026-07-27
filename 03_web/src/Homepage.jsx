import React from 'react'
import Header from './Header'
import Footer from './Footer'

function Homepage() {
    return (
        <>
            <div className="text-center pt-5 mb-5 my-5 bg-success" style={{height:'550px',  backgroundImage:'url(https://media.istockphoto.com/id/1453883410/vector/abstract-colorful-background-shoes.jpg?s=612x612&w=0&k=20&c=SaDNkVZBts8-sXMRBrMusUlRLWH3O65lMYYgMR_gw3I= )', backgroundRepeat:'no-repeat' , WebkitBackgroundSize:'cover' , backgroundPosition:'center'}} >
                <h1
                    className="fw-bold display-5 text-success"
                    
                >
                    Step Into Style
                </h1>

                <p className="fs-5 text-dark pt-5">
                    Discover our latest collection of premium sneakers
                    <br />
                    — comfort, design, and performance in every pair.
                </p>

                <h1 className='text-success pt-5'>Wel come to our shope</h1>
            </div>
        </>
    )
}

export default Homepage