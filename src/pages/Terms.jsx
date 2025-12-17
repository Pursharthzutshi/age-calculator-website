import './Terms.css';

const Terms = () => {
    return (
        <div className="terms-page">
            <section className="page-header">
                <div className="container">
                    <h1>Terms of Service</h1>
                    <p className="section-subtitle">
                        Last updated: December 2024
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="content-section">
                        <h3>Acceptance of Terms</h3>
                        <p>
                            By downloading, installing, or using the Age Calculator app, you agree to be bound by these
                            Terms of Service. If you do not agree to these terms, please do not use the app.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Description of Service</h3>
                        <p>
                            Age Calculator is a mobile application that provides age calculation tools, birthday countdowns,
                            zodiac information, greeting card creation, and related features. The app is provided "as is"
                            for personal, non-commercial use.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>User Responsibilities</h3>
                        <p>When using Age Calculator, you agree to:</p>
                        <ul>
                            <li>Use the app only for lawful purposes</li>
                            <li>Provide accurate information for calculations</li>
                            <li>Not attempt to modify, reverse engineer, or hack the app</li>
                            <li>Not use the app to create offensive or inappropriate content</li>
                        </ul>
                    </div>

                    <div className="content-section">
                        <h3>Intellectual Property</h3>
                        <p>
                            All content, features, and functionality of Age Calculator, including but not limited to
                            design, graphics, text, and code, are owned by us and are protected by international
                            copyright, trademark, and other intellectual property laws.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Accuracy of Calculations</h3>
                        <p>
                            While we strive to provide accurate age calculations and related information, we do not
                            guarantee the accuracy of results. The app is designed for entertainment and informational
                            purposes. Please consult official sources for legal or medical purposes.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Advertisements</h3>
                        <p>
                            The free version of Age Calculator displays advertisements provided by third-party ad networks.
                            By using the app, you consent to viewing these advertisements. We are not responsible for the
                            content of third-party advertisements.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Limitation of Liability</h3>
                        <p>
                            To the fullest extent permitted by law, we shall not be liable for any indirect, incidental,
                            special, consequential, or punitive damages arising out of your use of the app. Our total
                            liability shall not exceed the amount you paid for the app.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Changes to Terms</h3>
                        <p>
                            We reserve the right to modify these terms at any time. Continued use of the app after changes
                            constitutes acceptance of the new terms. We encourage you to review these terms periodically.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Termination</h3>
                        <p>
                            We may terminate or suspend your access to the app at any time, without prior notice, for
                            conduct that we believe violates these terms or is harmful to other users or us.
                        </p>
                    </div>

                    <div className="content-section">
                        <h3>Contact</h3>
                        <p>
                            For questions about these Terms of Service, please contact us at{' '}
                            <a href="mailto:taptapcreate43@gmail.com">taptapcreate43@gmail.com</a>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Terms;
