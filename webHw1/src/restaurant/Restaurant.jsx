
import "./Restuarant.css"
import RestuarantHeader from "./RestaurantHeader";
import RestuarantBody from "./RestaurantBody";

// import 'slick-carousel/slick/slick.css';
// import 'slick-carousel/slick/slick-theme.css';



function HeroSection() {
    return (
        <div className="hero-container">
            <div className="banner-image-container">
                <img src="./src/assets/BannerImg.png"/>
            </div>
        </div>
    );
}

function AboutSection() {
    return (
        <div className="about-container">
            <h2>About Us</h2>
            <p>
                TokyoFusion is a Japanese restaurant that aims to server authenic Japanese food. 
                Our goal is to provide customers with fresh food and be able taste the true flavors of 
                Japanese food without being in Japan. We serve a many Japanese food ranging from a bowl of ramen 
                and many other Japanese street food.
            </p>
            <p>Reserve your table now</p>
        </div>
    )
}


function Contact() {
    return (
        <div className="contact-container">
            <div className="map-container">
                <img src="./src/assets/map.png"/>
            </div>

            <div className="form-container">
                <h2>Want to Ask Questions? </h2>
            
                <form>
                    <label htmlFor="name">Name:</label>
                    <input type="text" id="name" name="name" required/>

                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" required/>

                    <label htmlFor="message">Message:</label>
                    <textarea id="message" name="message" required/>

                    <button type="submit">Send</button>
                </form>
            </div>
        </div>
    );
}

function Footer() {
    return (
        <div className="footer-container">
            <div className="business-hours-container">
                <h2>Business Hours</h2>
                <h3>Monday - Friday: 8:30am - 11:00pm</h3>
                <h3>Saturday - Sunday: 8:30am - 10:30pm</h3>
            </div>

            <div className="social-media-container">
                <h2>Follow Us</h2>
                <div className="social-media-links">
                    <a href="">FaceBook</a>
                    <a href="">Instagram</a>
                    <a href="">Twitter</a>
                </div>
            </div>
        </div>
    );
}

export default function Restuarant() {
    return (
        <div className="webpage-container">
            <RestuarantHeader/>
            <HeroSection/>
            <AboutSection/>
            <RestuarantBody/>
            <Contact/>
            <Footer/>
        </div>
    );
}