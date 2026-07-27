function Onlinesection() {
    return (
        <section className='online-section'>
            <div className='online-container'>

                {/* Left Image */}
                <div className='online-image'>
                    <img src="https://tse1.mm.bing.net/th/id/OIP.wHBBf-iOEUpPT0Jr6WGo2wHaHw?rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
                </div>

                {/* Right Content */}
                <div className='online-content'>
                    <h2>
                        Online Course
                    </h2>

                    <p> In this comprehensive React Course, you'll delve into the world
                       <br /> of React, from its fundamentals to advanced techniques. Our <br />
                        expert instructors will guide you through every step.
                    </p>

                    <div className='features'>
                        {/* Feature 1 */}
                        <div className='feature'>
                            <h3>
                                Hands-On Projects
                            </h3>
                            <p >
                                Apply your knowledge to real-world projects, building aj robust
                                portfolio.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className='feature'>
                            <h3 >
                                Career Opportunities
                            </h3>
                            <p >
                                React developers are in high demand and this course is
                                designed for you!
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className='feature'>
                            <h3 >
                                Flexible Learning
                            </h3>
                            <p>
                                Access course materials whenever it suits your schedule.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Onlinesection
import './Onlinesection.css'
