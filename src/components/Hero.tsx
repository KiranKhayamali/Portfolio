import { Link } from "react-router-dom";

export default function Hero() {

    return (
        <section className="hero">
            <div className="hero-left"> 
                <h1>Hello!, I'm Kiran, a <span>passionate FullStack Developer</span></h1>
                <p>Building responsive, user-friendly websites and scalable web applications with modern technologies.</p>
                <Link to="/contact"><button>Contact Me!</button></Link>
            </div>
            <div className="hero-right">
                <div className="image-placeholder">
                    
                </div>
            </div>
        </section>
    )
}