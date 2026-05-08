import '../assets/style/Footer.css';
import { Link } from "react-router-dom";
import { NavHashLink } from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';


function Footer () {
    return (

    <>
    
    <footer className="footer-sec">
            <div className="container">
                <div className="row gy-4">
                    
                    <div className="col-lg-4 col-md-6 justify-content-center">
                        <h3 className="footer-logo">Glam Beauty</h3>
                        <p className="footer-desc">
                            Your ultimate destination for premium cosmetics and skincare. We bring out the glow in you with 100% authentic products.
                        </p>
                        <div className="social-links justify-content-center">
                            <a href="#"><i className="bi bi-instagram"></i></a>
                            <a href="#"><i className="bi bi-facebook"></i></a>
                            <a href="#"><i className="bi bi-twitter-x"></i></a>
                            <a href="#"><i className="bi bi-youtube"></i></a>
                        </div>
                    </div>

                    <div className="col-lg-2 col-md-6">
                        <h5 className="footer-title">Quick Links</h5>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/product">Shop</Link></li>
                            <li><Link to="/about">Our Story</Link></li>
                            <li><Link to="/login">Account</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-2 col-md-6">
                        <h5 className="footer-title">Categories</h5>
                        <ul className="footer-links">
                            <li><Link to="/product">Skin Care</Link></li>
                            <li><Link to="/product">Makeup</Link></li>
                            <li><Link to="/product">Hair Care</Link></li>
                            <li><Link to="/product">Fragrances</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-4 col-md-6 justify-content-center">
                        <h5 className="footer-title">Contact Us</h5>
                        <p className="contact-item"><i className="bi bi-geo-alt"></i> Glam Beauty, Bangalore, India.</p>
                        <p className="contact-item"><i className="bi bi-telephone"></i> +91 78549 58795.</p>
                        <p className="contact-item"><i className="bi bi-envelope"></i> glambeauty@gmail.com</p>
                    </div>

                </div>

                <hr className="footer-hr" />
                
                <div className="footer-bottom text-center">
                    <p>&copy; 2026 Glam Beauty. Crafted with Love.</p>
                </div>
            </div>
        </footer>
    
    </>    

    )
}

export default Footer;