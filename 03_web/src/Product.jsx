import React from 'react'
import { allData } from './Cards'
import { Link } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Product() {
    return (
        <>
            <div className="row">
                {
                    allData.map((v, i) => {
                        return (
                            <>
                                <Link className="col p-5 text-decoration-none"  to={`/product/${v.id}`}>
                                    <div className="card" style={{ width: "25rem" }}>
                                        <img src={v.image} className="card-img-top" style={{ height: 350 }} alt='.../' />
                                        <div className="card-body">
                                            <h4 className='card-name'>{v.name}</h4>
                                            <h3 className='card-price'>${v.price}</h3>
                                            <Link className="btn btn-warning w-100" to={`/product/${v.id}`}> <span className='p-2'>  </span>Read More</Link>
                                        </div>
                                    </div>
                                </Link>

                            </>
                        )
                    })
                }
            </div>
        </>
    )
}
