import { Link } from 'react-router-dom';
import { Coffee, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content container">
                <div className="footer-section">
                    <div className="footer-logo">
                        <Coffee size={32} />
                        <h3>Coffee Shop</h3>
                    </div>
                    <p>Premium coffee and pastries delivered to your door. Experience the perfect brew every time.</p>
                    <div className="social-links">
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/menu">Menu</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/cart">Cart</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Customer Service</h4>
                    <ul>
                        <li><Link to="/profile">My Account</Link></li>
                        <li><a href="#">Shipping Info</a></li>
                        <li><a href="#">Returns</a></li>
                        <li><a href="#">FAQ</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Contact Us</h4>
                    <ul className="contact-info">
                        <li>
                            <MapPin size={16} />
                            <span>123 Coffee Street, Bean City</span>
                        </li>
                        <li>
                            <Phone size={16} />
                            <span>(555) 123-4567</span>
                        </li>
                        <li>
                            <Mail size={16} />
                            <span>info@coffeeshop.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Coffee Shop. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
