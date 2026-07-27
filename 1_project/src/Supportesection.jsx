function Supportesection() {
    return(
         <section class="features-section">
            <div class="course-content2">

                {/* <!-- Left Content --> */}
                <div class="featurs-card2">

                    <div className='f-card'>
                        <div>
                            <h3>Routing with React Router</h3>
                            <p>
                                Create single-page applications (SPAs) <br /> with seamless
                                navigation using React <br /> Router.
                            </p>
                        </div>
                    </div>

                    <div className='f-card'>
                        <div>
                            <h3>Handling Forms</h3>
                            <p>
                                Master form handling in React and <br /> manage user input
                                effectively.
                            </p>
                        </div>
                    </div>

                    <div className='f-card'>
                        <div>
                            <h3>State Management</h3>
                            <p>
                                Explore state management options, <br /> including local component
                                state and global <br /> state using Redux or Context API.
                            </p>
                        </div>
                    </div>

                </div>

                {/* <!-- Right Card --> */}
                <div className='expert-card'>
                    <h2>Supportive <br /> Community</h2>
                    <p>
                        Connect with fellow learners, share <br /> experiences,
                        and get support from instructors <br /> and peers.
                    </p>
                </div>

            </div>
        </section>
    )
}
export default Supportesection
import'./Supportesection.css'