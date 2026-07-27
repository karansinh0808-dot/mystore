function Expertsection() {
    return (
        <section className="why-course">
            <div className="header">
                <h1>Why choose our course?</h1>
                <p>
                    Discover the unique advantages, benefits, and standout features that
                    set our <br /> course apart from the rest.
                </p>
            </div>

            <div className="course-content">
                {/* Left Card */}
                <div className="expert-card">
                    <div>
                        <h2>Expert Instructors</h2>
                        <p>
                            Learn from industry professionals with years of <br /> hands-on
                            experience in React development.
                        </p>
                    </div>
                </div>


                <div className='feauters-card'>
                    <div className="f-card">
                        <h3>React Fundamentals</h3>
                        <p>
                            Start with the basics. Understand React's <br /> core concepts,
                            component structure, and <br /> the virtual DOM.
                        </p>
                    </div>
                    <div className="f-card">
                        <h3>State and Props</h3>
                        <p>
                            Learn how to manage component state <br />and utilize props to
                            pass data between <br /> components.
                        </p>
                    </div>
                    <div className="f-card">
                        <h3>Component Lifecycle</h3>
                        <p>
                            Dive into the lifecycle of React components <br /> and harness
                            its power to control your <br /> application's behavior.
                        </p>

                    </div>
                </div>
            </div>
        </section>
    )
}
export default Expertsection
import './Expertsection.css'