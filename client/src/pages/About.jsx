import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <main className="py-16">
            <video autoPlay muted loop className="bg-video">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <section className="text-center mb-20 p-8 border-b-2 border-cfh-green/30">
                    <h1 className="text-6xl sm:text-7xl font-extrabold text-white mb-4 leading-tight">
                        Our Story. Our <span className="text-cfh-green">Faith</span>.
                    </h1>
                    <p className="text-2xl text-gray-300 max-w-4xl mx-auto">
                        CFH Chapel is a Christ-centered, Bible-believing church committed to raising disciples,
                        strengthening families, and transforming communities.
                    </p>
                    <p className="mt-4 text-gray-400 text-lg">
                        We believe in authentic relationships, intentional discipleship, and serving with
                        excellence.
                    </p>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
                    <div className="section-card bg-cfh-dark-lighter rounded-xl p-8 shadow-xl border-l-4 border-cfh-green">
                        <div className="flex items-center space-x-4 mb-4">
                            <i className="fas fa-cross text-4xl text-cfh-gold"></i>
                            <h2 className="text-3xl font-bold text-white">Our Mission</h2>
                        </div>
                        <p className="text-gray-300 leading-relaxed text-lg">
                            Delivering Hope by making disciples who grow spiritually, serve passionately, and influence their world for Christ.
                        </p>
                    </div>
                    <div className="section-card bg-cfh-dark-lighter rounded-xl p-8 shadow-xl border-l-4 border-cfh-gold">
                        <div className="flex items-center space-x-4 mb-4">
                            <i className="fas fa-eye text-4xl text-cfh-gold"></i>
                            <h2 className="text-3xl font-bold text-white">Our Vision</h2>
                        </div>
                        <p className="text-gray-300 leading-relaxed text-lg">
                            A family that loves Christ above all, loves each deeply, discovers  our gifts for God’s service.
                        </p>
                    </div>
                </section>

                <section className="mb-20">
                    <div className="relative overflow-hidden rounded-2xl shadow-2xl group h-[400px] md:h-[500px]">
                        <img src="/Static/JPG/Gemini_Generated_Image_b8nfefb8nfefb8nf.png" alt="CFH Chapel Building" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-cfh-dark via-cfh-dark/40 to-transparent flex items-end p-8 md:p-12">
                            <div>
                                <h2 className="text-4xl font-extrabold text-white mb-2">Our Sanctuary</h2>
                                <p className="text-cfh-gold text-xl font-semibold">A place of worship, a home for the soul.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-cfh-dark-lighter rounded-xl p-8 md:p-12 mb-20 shadow-2xl">
                    <h2 className="text-4xl font-extrabold text-white text-center mb-10 border-b border-cfh-gold/50 pb-4"> Our Core Beliefs: What Guides Us</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 text-center">
                        <div className="value-card p-6 bg-cfh-dark rounded-lg">
                            <i className="fas fa-heart text-cfh-green text-3xl mb-2"></i>
                            <h3 className="font-bold text-xl text-white">Love </h3>
                            <p className="text-sm text-gray-400">We care and share with one another.</p>
                        </div>
                        <div className="value-card p-6 bg-cfh-dark rounded-lg">
                            <i className="fas fa-book-open-reader text-cfh-green text-3xl mb-2"></i>
                            <h3 className="font-bold text-xl text-white">Discipleship</h3>
                            <p className="text-sm text-gray-400">We follow Jesus and intentionally help others follow Him..</p>
                        </div>
                        <div className="value-card p-6 bg-cfh-dark rounded-lg">
                            <i className="fas fa-award text-cfh-green text-3xl mb-2"></i>
                            <h3 className="font-bold text-xl text-white">Accountability.</h3>
                            <p className="text-sm text-gray-400">We grow, serve, and build each other</p>
                        </div>
                        <div className="value-card p-6 bg-cfh-dark rounded-lg">
                            <i className="fas fa-hands-praying text-cfh-green text-3xl mb-2"></i>
                            <h3 className="font-bold text-xl text-white">Devotion</h3>
                            <p className="text-sm text-gray-400">We commit to prayer, Scripture, and worship.</p>
                        </div>
                        <div className="value-card p-6 bg-cfh-dark rounded-lg">
                            <i className="fas fa-hand-holding-dollar text-cfh-green text-3xl mb-2"></i>
                            <h3 className="font-bold text-xl text-white">Stewardship</h3>
                            <p className="text-sm text-gray-400">We use our gifts, time, and resources for God’s glory.</p>
                        </div>
                        <div className="value-card p-6 bg-cfh-dark rounded-lg">
                            <i className="fas fa-star text-cfh-green text-3xl mb-2"></i>
                            <h3 className="font-bold text-xl text-white">Faith </h3>
                            <p className="text-sm text-gray-400">We trust God for great things and step out boldly.</p>
                        </div>
                    </div>
                </section>

                <section className="bg-cfh-dark-lighter rounded-xl p-8 md:p-12 shadow-lg mb-20 border-l-8 border-cfh-green">
                    <h2 className="text-4xl font-extrabold text-center text-white mb-10">Living Out Our Mission</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-cfh-dark rounded-lg p-6 shadow-md">
                            <h3 className="text-2xl font-bold text-cfh-green mb-3">Who We Are (Our Identity)</h3>
                            <p className="text-gray-400 leading-relaxed">
                                CFH Chapel is more than a building; it's a spiritual family. We focus intensely on making disciples through authentic relationships and helping people find their God-given purpose. Every ministry and initiative is designed to help you connect with Jesus and grow in His likeness.
                            </p>
                        </div>
                        <div className="bg-cfh-dark rounded-lg p-6 shadow-md">
                            <h3 className="text-2xl font-bold text-cfh-green mb-3">Our Focus (Our Action)</h3>
                            <ul className="space-y-4 text-gray-400">
                                <li className="flex items-start"><i className="fas fa-people-group text-cfh-gold mr-3 mt-1"></i> <span className="font-semibold text-white">Hope Cells (Small Groups):</span> Building deep, intentional community and spiritual accountability.</li>
                                <li className="flex items-start"><i className="fas fa-hand-heart text-cfh-gold mr-3 mt-1"></i> <span className="font-semibold text-white">Community Outreach:</span> Active service and social action to meet needs and demonstrate God's love.</li>
                                <li className="flex items-start"><i className="fas fa-children text-cfh-gold mr-3 mt-1"></i> <span className="font-semibold text-white">Generational Ministries:</span> Investing heavily in powerful youth and children's programs.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="py-16 bg-cfh-dark-lighter text-center">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                        <h2 className="text-3xl font-extrabold text-white mb-4">YOU BELONG IN THIS FAMILY</h2>
                        <p className="text-xl text-cfh-gold max-w-2xl mx-auto mb-8">
                            Whether new to the faith or growing in it, CFH Chapel is a place where you  flourish.
                        </p>
                        <Link to="/visit" className="px-8 py-3 bg-cfh-green text-white font-bold text-lg rounded-full shadow-xl hover:bg-cfh-green-hover transition duration-300 transform hover:scale-105 inline-block">
                            Plan Your First Visit
                        </Link>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default About;
