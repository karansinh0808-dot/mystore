import React from 'react'
import allData from './Card'
import { Link } from 'react-router-dom'

export default function Products() {
    return (
        <>
            <div className="row mt-5 mb-5" style={{marginLeft:'140px'}}>
                {
                    allData.map((v, i) => {
                        return (
                            <>
                                <Link className="col p-5 text-decoration-none" to={`/Products/${v.id}`}>
                                    <div className="card" style={{ width: "25rem" }}>
                                        <img src={v.image} className="card-img-top" style={{ height: 350 }} alt='.../' />
                                        <div className="card-body">
                                            <h4 className='card-name'>{v.name}</h4>
                                            <h3 className='card-price'>{v.price}</h3>
                                            <Link className="btn btn-warning w-100" to={`/Products/${v.id}`}> Read More</Link>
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
