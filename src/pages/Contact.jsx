import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-page">
            <section className="page-header">
                <div className="container">
                    <h1>Contact Us</h1>
                    <p className="section-subtitle">
                        We'd love to hear from you
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="contact-card">
                        <div className="contact-icon">📧</div>
                        <h3>Get in Touch</h3>
                        <p>Have questions, suggestions, or feedback? We're here to help!</p>
                        <div className="contact-email">
                            <a href="mailto:taptapcreate43@gmail.com">taptapcreate43@gmail.com</a>
                        </div>
                        <p className="contact-note">
                            We typically respond within 24-48 hours
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
