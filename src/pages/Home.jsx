import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const Home = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const scaleVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    // Portfolio data with categories
    const portfolioItems = [
        { id: 1, category: 'residential', image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&h=450&fit=crop', title: 'Modern Living Room' },
        { id: 2, category: 'commercial', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=450&fit=crop', title: 'Minimalist Kitchen' },
        { id: 3, category: 'residential', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=450&fit=crop', title: 'Elegant Bedroom' },
        { id: 4, category: 'commercial', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=450&fit=crop', title: 'Corporate Office' },
        { id: 5, category: 'renovation', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&h=450&fit=crop', title: 'Luxury Bathroom' },
        { id: 6, category: 'residential', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=450&fit=crop', title: 'Cozy Dining Space' },
    ];

    const filteredPortfolio = activeFilter === 'all'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === activeFilter);

    // Testimonials data
    const testimonials = [
        {
            quote: "Absolutely transformed our home! The attention to detail and ability to capture our style was impressive. Every corner now reflects our personality.",
            author: "Sarah Jenkins",
            role: "Homeowner"
        },
        {
            quote: "Professional, creative, and a joy to work with. They turned our office into a place everyone loves coming to. Productivity has never been better.",
            author: "Michael Chen",
            role: "CEO, Tech Startup"
        },
        {
            quote: "The best investment we made for our new house. The flow and functionality are perfect for our family. We couldn't be happier!",
            author: "Emma Thompson",
            role: "Family of Four"
        },
        {
            quote: "Exceptional service from start to finish. They listened to our needs and delivered beyond expectations. Highly recommended!",
            author: "Robert Martinez",
            role: "Restaurant Owner"
        }
    ];

    // Auto-rotate testimonials
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [testimonials.length]);

    // Counter animation hook
    const Counter = ({ end, duration = 2000, suffix = '' }) => {
        const [count, setCount] = useState(0);
        const counterRef = useRef(null);
        const isInView = useInView(counterRef, { once: true });

        useEffect(() => {
            if (!isInView) return;

            let startTime;
            const animate = (currentTime) => {
                if (!startTime) startTime = currentTime;
                const progress = (currentTime - startTime) / duration;

                if (progress < 1) {
                    setCount(Math.floor(end * progress));
                    requestAnimationFrame(animate);
                } else {
                    setCount(end);
                }
            };

            requestAnimationFrame(animate);
        }, [isInView, end, duration]);

        return <span ref={counterRef}>{count}{suffix}</span>;
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
        >
            {/* Enhanced Hero Section with Parallax */}
            <section className="hero" ref={heroRef}>
                <motion.div
                    className="hero-background"
                    style={{ scale, opacity }}
                />
                <div className="hero-content">
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="hero-tag"
                    >
                        Luxury Interior Design Studio
                    </motion.div>
                    <motion.h1
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                        className="text-gradient"
                    >
                        Interior Design Excellence
                    </motion.h1>
                    <motion.p
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                    >
                        Transform your living spaces into works of art. We specialize in creating timeless, functional interiors that reflect your unique style and enhance your everyday life.
                    </motion.p>
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="hero-buttons"
                    >
                        <motion.button
                            className="hero-cta primary"
                            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(212, 175, 55, 0.4)" }}
                            whileTap={{ scale: 0.98 }}
                        >
                            View Portfolio
                        </motion.button>
                        <motion.button
                            className="hero-cta secondary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Contact Us
                        </motion.button>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="hero-scroll-indicator"
                    >
                        <div className="scroll-arrow" />
                    </motion.div>
                </div>
            </section>

            {/* Statistics Section */}
            <motion.section
                className="stats-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <div className="container">
                    <div className="stats-grid">
                        <motion.div variants={scaleVariants} className="stat-card">
                            <div className="stat-number">
                                <Counter end={500} suffix="+" />
                            </div>
                            <div className="stat-label">Projects Completed</div>
                        </motion.div>
                        <motion.div variants={scaleVariants} className="stat-card">
                            <div className="stat-number">
                                <Counter end={15} suffix="+" />
                            </div>
                            <div className="stat-label">Years Experience</div>
                        </motion.div>
                        <motion.div variants={scaleVariants} className="stat-card">
                            <div className="stat-number">
                                <Counter end={98} suffix="%" />
                            </div>
                            <div className="stat-label">Client Satisfaction</div>
                        </motion.div>
                        <motion.div variants={scaleVariants} className="stat-card">
                            <div className="stat-number">
                                <Counter end={50} suffix="+" />
                            </div>
                            <div className="stat-label">Awards Won</div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Enhanced Services Section */}
            <motion.section
                className="section services-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="section-header">
                    <h2 className="section-title">Our Services</h2>
                    <p className="section-subtitle">Comprehensive design solutions tailored to your needs</p>
                </motion.div>
                <div className="services-grid">
                    <motion.div
                        variants={itemVariants}
                        className="service-card glass-effect"
                        whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)" }}
                    >
                        <div className="service-icon">🏠</div>
                        <h3>Residential Design</h3>
                        <p>Creating personalized living spaces that blend comfort with sophistication. From cozy apartments to luxury estates.</p>
                        <motion.div
                            className="service-link"
                            whileHover={{ x: 5 }}
                        >
                            Learn More →
                        </motion.div>
                    </motion.div>
                    <motion.div
                        variants={itemVariants}
                        className="service-card glass-effect"
                        whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)" }}
                    >
                        <div className="service-icon">🏢</div>
                        <h3>Commercial Spaces</h3>
                        <p>Designing inspiring work environments that boost productivity and brand identity. Offices that people love.</p>
                        <motion.div
                            className="service-link"
                            whileHover={{ x: 5 }}
                        >
                            Learn More →
                        </motion.div>
                    </motion.div>
                    <motion.div
                        variants={itemVariants}
                        className="service-card glass-effect"
                        whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)" }}
                    >
                        <div className="service-icon">🔨</div>
                        <h3>Renovation</h3>
                        <p>Transforming existing spaces with modern aesthetics and improved functionality. Breathe new life into your property.</p>
                        <motion.div
                            className="service-link"
                            whileHover={{ x: 5 }}
                        >
                            Learn More →
                        </motion.div>
                    </motion.div>
                    <motion.div
                        variants={itemVariants}
                        className="service-card glass-effect"
                        whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)" }}
                    >
                        <div className="service-icon">💡</div>
                        <h3>Consultation</h3>
                        <p>Expert advice and guidance for your design projects. Get professional insights to make informed decisions.</p>
                        <motion.div
                            className="service-link"
                            whileHover={{ x: 5 }}
                        >
                            Learn More →
                        </motion.div>
                    </motion.div>
                    <motion.div
                        variants={itemVariants}
                        className="service-card glass-effect"
                        whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)" }}
                    >
                        <div className="service-icon">🎨</div>
                        <h3>Custom Furniture</h3>
                        <p>Bespoke furniture designed and crafted to perfectly fit your space and style. Unique pieces that stand out.</p>
                        <motion.div
                            className="service-link"
                            whileHover={{ x: 5 }}
                        >
                            Learn More →
                        </motion.div>
                    </motion.div>
                    <motion.div
                        variants={itemVariants}
                        className="service-card glass-effect"
                        whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)" }}
                    >
                        <div className="service-icon">🌿</div>
                        <h3>Sustainable Design</h3>
                        <p>Eco-friendly solutions that are beautiful and responsible. Design that's good for you and the planet.</p>
                        <motion.div
                            className="service-link"
                            whileHover={{ x: 5 }}
                        >
                            Learn More →
                        </motion.div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Enhanced Portfolio with Filters */}
            <motion.section
                className="section portfolio-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="section-header">
                    <h2 className="section-title">Recent Projects</h2>
                    <p className="section-subtitle">Explore our latest interior design transformations</p>
                </motion.div>

                <motion.div variants={itemVariants} className="portfolio-filters">
                    <button
                        className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                        onClick={() => setActiveFilter('all')}
                    >
                        All Projects
                    </button>
                    <button
                        className={`filter-btn ${activeFilter === 'residential' ? 'active' : ''}`}
                        onClick={() => setActiveFilter('residential')}
                    >
                        Residential
                    </button>
                    <button
                        className={`filter-btn ${activeFilter === 'commercial' ? 'active' : ''}`}
                        onClick={() => setActiveFilter('commercial')}
                    >
                        Commercial
                    </button>
                    <button
                        className={`filter-btn ${activeFilter === 'renovation' ? 'active' : ''}`}
                        onClick={() => setActiveFilter('renovation')}
                    >
                        Renovation
                    </button>
                </motion.div>

                <motion.div
                    className="portfolio-grid"
                    layout
                >
                    {filteredPortfolio.map((item) => (
                        <motion.div
                            key={item.id}
                            className="portfolio-item"
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.5 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="portfolio-image-wrapper">
                                <img src={item.image} alt={item.title} />
                                <motion.div
                                    className="portfolio-overlay"
                                    initial={{ opacity: 0 }}
                                    whileHover={{ opacity: 1 }}
                                >
                                    <h4>{item.title}</h4>
                                    <button className="view-btn">View Project</button>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.section>

            {/* Enhanced Process Section with Timeline */}
            <motion.section
                className="section process-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="section-header">
                    <h2 className="section-title">Our Process</h2>
                    <p className="section-subtitle">A proven approach to bringing your vision to life</p>
                </motion.div>
                <div className="process-timeline">
                    <motion.div variants={itemVariants} className="process-step-enhanced">
                        <div className="step-indicator">
                            <div className="step-number-circle">01</div>
                            <div className="step-line" />
                        </div>
                        <div className="step-content">
                            <h3>Consultation</h3>
                            <p>We meet to understand your vision, needs, and lifestyle to create a tailored design brief. This initial phase sets the foundation for everything to come.</p>
                        </div>
                    </motion.div>
                    <motion.div variants={itemVariants} className="process-step-enhanced">
                        <div className="step-indicator">
                            <div className="step-number-circle">02</div>
                            <div className="step-line" />
                        </div>
                        <div className="step-content">
                            <h3>Concept Development</h3>
                            <p>We develop creative concepts, mood boards, and detailed space plans for your approval. Every element is carefully considered.</p>
                        </div>
                    </motion.div>
                    <motion.div variants={itemVariants} className="process-step-enhanced">
                        <div className="step-indicator">
                            <div className="step-number-circle">03</div>
                            <div className="step-line" />
                        </div>
                        <div className="step-content">
                            <h3>Execution</h3>
                            <p>Our team manages the renovation, procurement, and installation with precision. We handle all the details so you don't have to.</p>
                        </div>
                    </motion.div>
                    <motion.div variants={itemVariants} className="process-step-enhanced last">
                        <div className="step-indicator">
                            <div className="step-number-circle">04</div>
                        </div>
                        <div className="step-content">
                            <h3>Reveal</h3>
                            <p>The final walk-through where you experience your transformed space for the first time. This is where dreams become reality.</p>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Enhanced Team Section */}
            <motion.section
                className="section team-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="section-header">
                    <h2 className="section-title">Meet Our Team</h2>
                    <p className="section-subtitle">Passionate designers dedicated to excellence</p>
                </motion.div>
                <div className="team-grid">
                    <motion.div
                        variants={itemVariants}
                        className="team-member"
                        whileHover={{ y: -10 }}
                    >
                        <div className="member-image-container">
                            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" alt="Elena Rodriguez" className="member-image" />
                            <div className="member-social">
                                <a href="#" className="social-link">LinkedIn</a>
                                <a href="#" className="social-link">Instagram</a>
                            </div>
                        </div>
                        <h3>Elena Rodriguez</h3>
                        <div className="member-role">Principal Designer</div>
                        <p>With 15 years of experience, Elena brings a unique blend of architectural structure and artistic flair to every project.</p>
                    </motion.div>
                    <motion.div
                        variants={itemVariants}
                        className="team-member"
                        whileHover={{ y: -10 }}
                    >
                        <div className="member-image-container">
                            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" alt="David Kim" className="member-image" />
                            <div className="member-social">
                                <a href="#" className="social-link">LinkedIn</a>
                                <a href="#" className="social-link">Instagram</a>
                            </div>
                        </div>
                        <h3>David Kim</h3>
                        <div className="member-role">Senior Architect</div>
                        <p>David plans spaces that are not just beautiful but incredibly functional, ensuring every square foot serves a purpose.</p>
                    </motion.div>
                    <motion.div
                        variants={itemVariants}
                        className="team-member"
                        whileHover={{ y: -10 }}
                    >
                        <div className="member-image-container">
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" alt="Marcus Thorne" className="member-image" />
                            <div className="member-social">
                                <a href="#" className="social-link">LinkedIn</a>
                                <a href="#" className="social-link">Instagram</a>
                            </div>
                        </div>
                        <h3>Marcus Thorne</h3>
                        <div className="member-role">Project Manager</div>
                        <p>Marcus ensures that your dream design becomes a reality on time and on budget, managing every detail of the execution.</p>
                    </motion.div>
                </div>
            </motion.section>

            {/* Enhanced Testimonials with Carousel */}
            <motion.section
                className="section testimonials-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="section-header">
                    <h2 className="section-title">Client Stories</h2>
                    <p className="section-subtitle">What our clients say about working with us</p>
                </motion.div>
                <div className="testimonial-carousel">
                    <motion.div
                        key={currentTestimonial}
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        transition={{ duration: 0.5 }}
                        className="testimonial-card-large"
                    >
                        <div className="quote-large">"</div>
                        <p className="testimonial-text">{testimonials[currentTestimonial].quote}</p>
                        <div className="testimonial-author">
                            <div className="author-name">{testimonials[currentTestimonial].author}</div>
                            <div className="author-role">{testimonials[currentTestimonial].role}</div>
                        </div>
                    </motion.div>
                    <div className="carousel-indicators">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                className={`indicator ${index === currentTestimonial ? 'active' : ''}`}
                                onClick={() => setCurrentTestimonial(index)}
                            />
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* CTA Section */}
            <motion.section
                className="cta-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={containerVariants}
            >
                <div className="container">
                    <motion.div variants={scaleVariants} className="cta-content">
                        <h2>Ready to Transform Your Space?</h2>
                        <p>Let's create something extraordinary together. Get in touch to start your design journey.</p>
                        <div className="cta-buttons">
                            <motion.button
                                className="cta-btn primary"
                                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212, 175, 55, 0.5)" }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Schedule Consultation
                            </motion.button>
                            <motion.button
                                className="cta-btn secondary"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                View Our Work
                            </motion.button>
                        </div>
                        <div className="cta-info">
                            <div className="info-item">
                                <span className="info-icon">📞</span>
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">✉️</span>
                                <span>hello@interiordesign.com</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>
        </motion.div>
    );
};

export default Home;
