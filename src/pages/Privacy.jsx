import './Privacy.css';

const Privacy = () => {
    return (
        <div className="privacy-page">
            <section className="page-header">
                <div className="container">
                    <h1>Privacy Policy</h1>
                    <p className="section-subtitle">
                        Last updated: December 2024
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="content-section">
                        <h3>Introduction</h3>
                        <p>
                            Welcome to Age Calculator. We respect your privacy and are committed to protecting your personal data.
                            This privacy policy explains how we collect, use, and safeguard your information when you use our app.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Information We Collect</h3>
                        <p>Age Calculator collects minimal information to provide you with the best experience:</p>
                        <ul>
                            <li><strong>Birth Date:</strong> Stored locally on your device to calculate your age</li>
                            <li><strong>App Preferences:</strong> Your theme settings and other preferences stored locally</li>
                            <li><strong>Analytics Data:</strong> Anonymous usage statistics to improve the app</li>
                        </ul>
                    </div>

                    <div className="content-section">
                        <h3>How We Use Your Information</h3>
                        <p>We use the information we collect to:</p>
                        <ul>
                            <li>Provide accurate age calculations and related features</li>
                            <li>Remember your preferences and settings</li>
                            <li>Improve our app based on anonymous usage patterns</li>
                            <li>Display relevant advertisements through our ad partners</li>
                        </ul>
                    </div>

                    <div className="content-section">
                        <h3>Data Storage</h3>
                        <p>
                            Your personal data, including your birth date and preferences, is stored locally on your device.
                            We do not transmit this information to our servers. Your data remains private and under your control.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Third-Party Services</h3>
                        <p>Our app may use third-party services that collect information:</p>
                        <ul>
                            <li><strong>Google AdMob:</strong> For displaying advertisements</li>
                            <li><strong>Analytics Services:</strong> For understanding app usage patterns</li>
                        </ul>
                        <p>These services have their own privacy policies governing data collection.</p>
                    </div>

                    <div className="content-section">
                        <h3>Your Rights</h3>
                        <p>You have the right to:</p>
                        <ul>
                            <li>Access the data stored on your device</li>
                            <li>Delete your data by uninstalling the app</li>
                            <li>Opt out of personalized advertisements</li>
                        </ul>
                    </div>

                    <div className="content-section">
                        <h3>Children's Privacy</h3>
                        <p>
                            Our app is suitable for all ages. We do not knowingly collect personal information from children
                            under 13 without parental consent. All data is stored locally on the device.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Contact Us</h3>
                        <p>
                            If you have any questions about this Privacy Policy, please contact us at{' '}
                            <a href="mailto:taptapcreate43@gmail.com">taptapcreate43@gmail.com</a>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Privacy;
