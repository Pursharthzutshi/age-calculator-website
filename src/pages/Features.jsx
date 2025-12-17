import { useState } from 'react';
import DeviceToggle from '../components/DeviceToggle';
import ImageGallery from '../components/ImageGallery';
import './Features.css';

const Features = () => {
    const [selectedDevice, setSelectedDevice] = useState('iphone');

    const features = [
        {
            icon: '📅',
            title: 'Precise Age Calculator',
            desc: 'Calculate your exact age in years, months, and days with precision. See your age broken down by total months, weeks, days, hours, minutes, and seconds.',
            color: '#6366F1'
        },
        {
            icon: '🎂',
            title: 'Birthday Countdown',
            desc: 'Never miss your birthday! See exactly how many days, hours, and minutes until your next birthday celebration.',
            color: '#EC4899'
        },
        {
            icon: '🔄',
            title: 'Future Age Calculator',
            desc: "Select any future date and discover exactly how old you'll be. Perfect for planning milestones and celebrations.",
            color: '#8B5CF6'
        },
        {
            icon: '⏪',
            title: 'Reverse Calculator',
            desc: 'Enter an age and find out what birth date would result in that age. Great for curiosity and planning.',
            color: '#F59E0B'
        },
        {
            icon: '👶',
            title: 'Baby Age Tracker',
            desc: "Track your baby's age in days, weeks, and months. Perfect for new parents celebrating early milestones.",
            color: '#10B981'
        },
        {
            icon: '🪐',
            title: 'Planet Ages',
            desc: 'Discover your age on Mercury, Venus, Mars, Jupiter, Saturn, Uranus, and Neptune based on their orbital periods.',
            color: '#06B6D4'
        },
        {
            icon: '❤️',
            title: 'Relationship Calculator',
            desc: 'Calculate how long you and your partner have been together in years, months, and days.',
            color: '#EF4444'
        },
        {
            icon: '🎯',
            title: 'Age Milestones',
            desc: 'See countdowns to your next milestone birthdays - 30, 40, 50, and beyond!',
            color: '#10B981'
        },
        {
            icon: '🐕',
            title: 'Dog Age Calculator',
            desc: "Convert your dog's age to human years accurately based on their life stage - from puppy to senior.",
            color: '#A855F7'
        },
        {
            icon: '🐱',
            title: 'Cat Age Calculator',
            desc: "Find out your cat's age in human years with accurate life stage calculations.",
            color: '#06B6D4'
        },
        {
            icon: '✨',
            title: 'Zodiac Profile',
            desc: 'Explore your zodiac sign with detailed personality traits, compatibility info, and characteristics.',
            color: '#8B5CF6'
        },
        {
            icon: '💌',
            title: 'Greeting Cards',
            desc: 'Create and share beautiful birthday greeting cards with customizable messages and designs.',
            color: '#EC4899'
        },
        {
            icon: '📊',
            title: 'Life Statistics',
            desc: 'View fascinating statistics about your life - heartbeats, breaths, meals, and more amazing facts.',
            color: '#6366F1'
        },
        {
            icon: '🌙',
            title: 'Dark Mode',
            desc: 'Easy on your eyes with a beautifully designed dark theme that works seamlessly day or night.',
            color: '#374151'
        }
    ];

    return (
        <div className="features-page">
            <section className="page-header">
                <div className="container">
                    <h1>Features</h1>
                    <p className="section-subtitle">
                        Discover all the amazing tools and features packed into Age Calculator
                    </p>
                </div>
            </section>

            {/* Features Grid */}
            <section className="section">
                <div className="container">
                    <div className="feature-grid">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="feature-card fade-in-up"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div
                                    className="feature-icon"
                                    style={{ background: `${feature.color}20`, color: feature.color }}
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

            {/* App Screenshots */}
            <section className="section screenshots-section">
                <div className="container">
                    <div className="section-title">
                        <h2>App Screenshots</h2>
                        <p className="section-subtitle">
                            Take a look at the beautiful and intuitive interface
                        </p>
                    </div>

                    <DeviceToggle
                        selected={selectedDevice}
                        onSelect={setSelectedDevice}
                    />

                    <ImageGallery device={selectedDevice} />
                </div>
            </section>
        </div>
    );
};

export default Features;
