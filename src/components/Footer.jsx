import React from 'react';
import { FaTwitter, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <div className="logo">
                        <div className="logo-icon">⚡</div>
                    </div>
                    <div className="social-icons">
                        <FaTwitter className="social-icon" />
                        <FaInstagram className="social-icon" />
                        <FaYoutube className="social-icon" />
                        <FaLinkedin className="social-icon" />
                    </div>
                </div>

                <div className="footer-section">
                    <h4>FAQ</h4>
                    <p>How can I get the best prices?</p>
                    <p>What's the delivery process?</p>
                </div>

                <div className="footer-section">
                    <h4>Contact</h4>
                    <p>Support@mail@support.com</p>
                    <p>+000 000 000 000</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;