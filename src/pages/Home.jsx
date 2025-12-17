import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    const features = [
        { icon: '📅', title: 'Age Calculator', desc: 'Calculate your exact age in years, months, and days' },
        { icon: '🎂', title: 'Birthday Countdown', desc: 'Never miss a birthday with our countdown feature' },
        { icon: '🪐', title: 'Planet Ages', desc: 'Discover your age on different planets' },
        { icon: '✨', title: 'Zodiac Profile', desc: 'Explore your zodiac sign characteristics' },
        { icon: '🐕', title: 'Pet Age Calculator', desc: 'Convert your pet\'s age to human years' },
        { icon: '💌', title: 'Greeting Cards', desc: 'Create beautiful birthday greeting cards' },
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content fade-in-up">
                    <h1>Age Calculator</h1>
                    <p>
                        Discover your age in years, months, days, hours, and even seconds.
                        Explore fun tools like planet ages, zodiac profiles, and more!
                    </p>
                    <div className="hero-buttons">
                        <Link to="/features" className="btn btn-primary">
                            Explore Features
                        </Link>
                        <Link to="/about" className="btn btn-outline">
                            Learn More
                        </Link>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="phone-mockup">
                        <div className="phone-screen">
                            <div className="app-preview">
                                <div className="preview-header">📅 Age Calculator</div>
                                <div className="preview-content">
                                    <div className="age-display">
                                        <span className="age-number">25</span>
                                        <span className="age-label">Years</span>
                                    </div>
                                    <div className="age-detail">3 Months, 15 Days</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Preview */}
            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <h2>Everything You Need</h2>
                        <p className="section-subtitle">
                            More than just an age calculator - explore a suite of fun and useful tools
                        </p>
                    </div>

                    <div className="feature-grid">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card fade-in-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div
                                    className="feature-icon"
                                    style={{ background: `linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)` }}
                                >
                                    {feature.icon}
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-desc">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content glass-card">
                        <h2>Ready to Explore?</h2>
                        <p>Download Age Calculator today and discover amazing facts about your age!</p>
                        <div className="hero-buttons">
                            <Link to="/features" className="btn btn-primary">
                                View All Features
                            </Link>
                            <Link to="/contact" className="btn btn-outline">
                                Get in Touch
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
