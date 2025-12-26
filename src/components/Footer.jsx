import { motion } from 'framer-motion';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-grid">
                    <div className="footer-section">
                        <h3 className="footer-logo">INTERIO</h3>
                        <p className="footer-description">
                            Creating timeless, functional interiors that reflect your unique style and enhance your everyday life.
                        </p>
                        <div className="social-links">
                            <motion.a
                                href="#"
                                className="social-icon"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                aria-label="Instagram"
                            >
                                📷
                            </motion.a>
                            <motion.a
                                href="#"
                                className="social-icon"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                aria-label="Pinterest"
                            >
                                📌
                            </motion.a>
                            <motion.a
                                href="#"
                                className="social-icon"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                aria-label="LinkedIn"
                            >
                                💼
                            </motion.a>
                            <motion.a
                                href="#"
                                className="social-icon"
                                whileHover={{ scale: 1.1, y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                aria-label="Facebook"
                            >
                                👥
                            </motion.a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="#work">Our Work</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#process">Process</a></li>
                            <li><a href="#team">Team</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Services</h4>
                        <ul className="footer-links">
                            <li><a href="#residential">Residential Design</a></li>
                            <li><a href="#commercial">Commercial Spaces</a></li>
                            <li><a href="#renovation">Renovation</a></li>
                            <li><a href="#consultation">Consultation</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contact</h4>
                        <ul className="footer-contact">
                            <li>
                                <span className="contact-icon">📍</span>
                                <span>123 Design Street, NY 10001</span>
                            </li>
                            <li>
                                <span className="contact-icon">📞</span>
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li>
                                <span className="contact-icon">✉️</span>
                                <span>hello@interiordesign.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Interior Design Studio. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#privacy">Privacy Policy</a>
                        <span>•</span>
                        <a href="#terms">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
