import { Coffee, Users, Award, Heart, Leaf, Globe } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <h1>Our Story</h1>
                    <p className="hero-subtitle">Brewing excellence since 2010</p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="section container">
                <div className="mission-grid">
                    <div className="mission-image">
                        <img
                            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800"
                            alt="Coffee farm"
                        />
                    </div>
                    <div className="mission-content">
                        <h2>Our Mission</h2>
                        <p>
                            At Coffee Shop, we're passionate about delivering the finest coffee experience to our customers.
                            We believe that every cup tells a story – from the careful cultivation of beans in remote mountain
                            regions to the expert roasting and brewing that brings out unique flavors.
                        </p>
                        <p>
                            Our mission is simple: to source the world's best coffee beans, roast them to perfection, and
                            share our love for coffee with communities everywhere. We're committed to sustainability, fair trade
                            practices, and creating meaningful connections with both our farmers and our customers.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section bg-cream section">
                <div className="container">
                    <h2 className="text-center mb-xl">Our Core Values</h2>
                    <div className="grid grid-3">
                        <div className="value-card">
                            <div className="value-icon">
                                <Coffee size={48} />
                            </div>
                            <h3>Quality First</h3>
                            <p>
                                We source only the finest Arabica beans from renowned coffee-growing regions. Each batch
                                is meticulously roasted to unlock its full potential and deliver exceptional flavor.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <Leaf size={48} />
                            </div>
                            <h3>Sustainability</h3>
                            <p>
                                Environmental responsibility is at our core. We partner with eco-friendly farms, use
                                biodegradable packaging, and support reforestation programs in coffee-growing regions.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <Heart size={48} />
                            </div>
                            <h3>Fair Trade</h3>
                            <p>
                                We ensure fair compensation for farmers and their communities. Every purchase supports
                                sustainable livelihoods and helps improve living conditions in farming regions.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <Users size={48} />
                            </div>
                            <h3>Community</h3>
                            <p>
                                Building connections is our passion. We create spaces where people gather, share stories,
                                and form lasting relationships over exceptional coffee.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <Award size={48} />
                            </div>
                            <h3>Excellence</h3>
                            <p>
                                From bean selection to brewing, we maintain rigorous quality standards. Our team of expert
                                baristas undergoes continuous training to perfect their craft.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="value-icon">
                                <Globe size={48} />
                            </div>
                            <h3>Global Impact</h3>
                            <p>
                                We source from over 15 countries across three continents, supporting diverse farming
                                communities and bringing unique flavors to your cup.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Journey Section */}
            <section className="journey-section section container">
                <h2 className="text-center mb-xl">Our Journey</h2>
                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-year">2010</div>
                        <div className="timeline-content">
                            <h3>The Beginning</h3>
                            <p>
                                Started as a small café with a big dream – to bring specialty coffee to our community.
                                Our founder, inspired by travels through coffee-growing regions, opened our first location.
                            </p>
                        </div>
                    </div>

                    <div className="timeline-item">
                        <div className="timeline-year">2013</div>
                        <div className="timeline-content">
                            <h3>Direct Trade Partnerships</h3>
                            <p>
                                Established direct relationships with coffee farmers in Ethiopia, Colombia, and Guatemala,
                                ensuring fair prices and sustainable practices.
                            </p>
                        </div>
                    </div>

                    <div className="timeline-item">
                        <div className="timeline-year">2016</div>
                        <div className="timeline-content">
                            <h3>Award Recognition</h3>
                            <p>
                                Won "Best Specialty Coffee Roaster" award. Expanded to three locations and launched our
                                online store to reach coffee lovers nationwide.
                            </p>
                        </div>
                    </div>

                    <div className="timeline-item">
                        <div className="timeline-year">2020</div>
                        <div className="timeline-content">
                            <h3>Sustainability Initiative</h3>
                            <p>
                                Achieved carbon-neutral status and launched our "One Cup, One Tree" program, planting
                                over 50,000 trees in coffee-growing regions.
                            </p>
                        </div>
                    </div>

                    <div className="timeline-item">
                        <div className="timeline-year">2024</div>
                        <div className="timeline-content">
                            <h3>Global Community</h3>
                            <p>
                                Serving customers in 30 states with 12 retail locations and a thriving online community.
                                Committed to innovation while honoring traditional coffee culture.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="team-section bg-cream section">
                <div className="container">
                    <h2 className="text-center mb-xl">Meet Our Team</h2>
                    <div className="grid grid-3">
                        <div className="team-member">
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
                                alt="Team member"
                            />
                            <h3>Michael Chen</h3>
                            <p className="team-role">Founder & Master Roaster</p>
                            <p>
                                With 15 years of experience, Michael oversees our roasting operations and sourcing
                                relationships with farming communities worldwide.
                            </p>
                        </div>

                        <div className="team-member">
                            <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
                                alt="Team member"
                            />
                            <h3>Sarah Martinez</h3>
                            <p className="team-role">Head Barista & Trainer</p>
                            <p>
                                Sarah leads our barista training program and has won multiple latte art championships.
                                She ensures every cup meets our exacting standards.
                            </p>
                        </div>

                        <div className="team-member">
                            <img
                                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
                                alt="Team member"
                            />
                            <h3>David Thompson</h3>
                            <p className="team-role">Sustainability Director</p>
                            <p>
                                David manages our environmental initiatives, farmer partnerships, and ensures our
                                operations remain carbon-neutral and ethically responsible.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section bg-brown section-lg">
                <div className="container text-center">
                    <h2>Join Our Coffee Community</h2>
                    <p className="mb-lg">
                        Experience the difference that passion, quality, and sustainability make in every cup
                    </p>
                    <a href="/menu" className="btn btn-lg btn-gold">Explore Our Menu</a>
                </div>
            </section>
        </div>
    );
};

export default About;
