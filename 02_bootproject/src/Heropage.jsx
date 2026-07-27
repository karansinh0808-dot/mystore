import React from 'react'
import { Button } from 'bootstrap'

export default function Heropage() {
  return (
<section className="hero-section">
    <div className="container hero-content d-flex align-items-center justify-content-center text-center">

        <div>
            <h1 className="hero-title mb-4">
                Master the Power of React <br />
                Beginner Course
            </h1>

            <p className="hero-text mb-5">
                Our React Course is your gateway to becoming a proficient React developer.
                Learn to build dynamic and interactive web applications using one of the
                most popular JavaScript libraries in the industry.
            </p>

            <a href="#" className="btn btn-custom">
                ENROLL TODAY
            </a>
        </div>

    </div>

</section>
 
  )
}
