import './About.css';

const About = () => {
    const appElements = [
        { icon: '📅', label: 'Age Tab', desc: 'Main age calculator' },
        { icon: '🎂', label: 'Birthday', desc: 'Countdown & wishes' },
        { icon: '🔧', label: 'Tools', desc: '8 unique calculators' },
        { icon: '✨', label: 'Zodiac', desc: 'Sign profiles' },
        { icon: '💌', label: 'Greetings', desc: 'Card creator' },
        { icon: '📊', label: 'Stats', desc: 'Life statistics' },
    ];

    return (
        <div className="about-page">
            <section className="page-header">
                <div className="container">
                    <h1>About</h1>
                    <p className="section-subtitle">
                        Learn more about Age Calculator
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="about-content">
                        <div className="content-section">
                            <h3>Our Story</h3>
                            <p>
                                Age Calculator was born from a simple idea: make age calculations fun and interesting.
                                What started as a basic calculator has evolved into a comprehensive app with unique
                                features you won't find elsewhere.
                            </p>
                            <p>
                                We believe that knowing your age shouldn't just be about numbers. It's about understanding
                                time, celebrating milestones, and discovering fascinating facts about your life journey.
                            </p>
                        </div>

                        <div className="content-section">
                            <h3>What Makes Us Different</h3>
                            <p>
                                Unlike other age calculators, we go beyond the basics. Calculate your age on different
                                planets, track your baby's growth, convert pet ages to human years, explore your zodiac
                                profile, and create beautiful greeting cards – all in one beautifully designed app.
                            </p>
                            <p>
                                Our commitment to design means you get an experience that's not just functional, but
                                visually stunning with smooth animations, intuitive navigation, and a premium dark theme.
                            </p>
                        </div>

                        <div className="content-section">
                            <h3>App Elements</h3>
                            <p>Explore the main sections of the Age Calculator app:</p>

                            <div className="app-elements-grid">
                                {appElements.map((element, index) => (
                                    <div key={index} className="app-element-card">
                                        <div className="element-icon">{element.icon}</div>
                                        <div className="element-info">
                                            <h4>{element.label}</h4>
                                            <p>{element.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="content-section">
                            <h3>Our Mission</h3>
                            <p>
                                To create the most comprehensive and beautiful age-related app that brings joy,
                                curiosity, and celebration to the simple act of calculating your age. We continuously
                                update the app with new features based on user feedback.
                            </p>
                        </div>

                        <div className="content-section">
                            <h3>Technology</h3>
                            <p>
                                Built with React Native for a native experience on both iOS and iPad. Designed with
                                attention to detail, featuring glassmorphism effects, smooth animations, and an
                                intuitive user interface that works beautifully in both light and dark modes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
