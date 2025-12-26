import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuVariants = {
        closed: {
            opacity: 0,
            x: "100%",
            transition: {
                duration: 0.3
            }
        },
        open: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.3,
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        closed: { opacity: 0, x: 20 },
        open: { opacity: 1, x: 0 }
    };

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <motion.div
                className="logo"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <div className="logo-container">
                    <div className="logo-square">
                        <img src="/logo.png" alt="INTERIO Logo" />
                    </div>
                    <span className="logo-text">INTERIO</span>
                </div>
            </motion.div>

            {/* Desktop Menu */}
            <ul className="nav-links desktop-menu">
                <motion.li whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                    <a href="#work">Work</a>
                </motion.li>
                <motion.li whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                    <a href="#services">Services</a>
                </motion.li>
                <motion.li whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                    <a href="#team">Team</a>
                </motion.li>
                <motion.li whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                    <a href="#contact">Contact</a>
                </motion.li>
            </ul>

            {/* Mobile Menu Button */}
            <button
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
            >
                <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
            </button>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        className="mobile-menu"
                        variants={menuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                    >
                        <motion.ul className="mobile-nav-links">
                            <motion.li variants={itemVariants}>
                                <a href="#work" onClick={() => setMobileMenuOpen(false)}>Work</a>
                            </motion.li>
                            <motion.li variants={itemVariants}>
                                <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
                            </motion.li>
                            <motion.li variants={itemVariants}>
                                <a href="#team" onClick={() => setMobileMenuOpen(false)}>Team</a>
                            </motion.li>
                            <motion.li variants={itemVariants}>
                                <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
                            </motion.li>
                        </motion.ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
