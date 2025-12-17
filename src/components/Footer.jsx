import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="brand-icon">📅</span>
                        <span className="brand-text">Age Calculator</span>
                        <p className="footer-tagline">Calculate your age with precision and discover fun facts about your life.</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-column">
                            <h4>Pages</h4>
                            <Link to="/">Home</Link>
                            <Link to="/features">Features</Link>
                            <Link to="/about">About</Link>
                        </div>
                        <div className="footer-column">
                            <h4>Legal</h4>
                            <Link to="/privacy">Privacy Policy</Link>
                            <Link to="/terms">Terms of Service</Link>
                            <Link to="/contact">Contact Us</Link>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Age Calculator. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
