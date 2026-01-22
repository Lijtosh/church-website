import React from 'react';
import { Link } from 'react-router-dom';

const Ministries = () => {
    return (
        <main>
            <section className="relative py-24 pt-32">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight">
                        Find Your Place: <br /><span className="text-cfh-gold italic">Our Ministries</span>
                    </h1>
                    <p className="text-xl text-gray-200 max-w-2xl mb-8 leading-relaxed mx-auto">
                        Growth happens in community and through service. Explore the different ways you can connect, serve, and deepen your faith journey at CFH Chapel.
                    </p>
                    <Link to="/contact" className="inline-block px-10 py-4 bg-cfh-green text-white font-bold text-lg rounded-xl shadow-xl hover:bg-cfh-green-hover transition-all transform hover:scale-105 no-underline">
                        Ready to Serve? Contact Us Today!
                    </Link>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        <div className="ministry-card rounded-2xl p-10">
                            <i className="fas fa-hand-holding-heart text-4xl text-cfh-gold mb-6"></i>
                            <h3 className="text-2xl font-bold text-white mb-4">Outreach (CONNECT)</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">Focused on sharing the hope of Christ beyond our walls. This team organizes evangelism efforts, community service projects, and local missions to serve the less fortunate.</p>
                            <ul className="list-disc list-inside text-gray-300 mb-8 space-y-1 flex-grow">
                                <li>Community Feeding Programs</li>
                                <li>Local Missions & Evangelism</li>
                                <li>Mentorship Initiatives</li>
                            </ul>
                            <Link to="/ministries/outreach" className="px-6 py-3 bg-cfh-green text-white font-bold rounded-xl text-center hover:bg-cfh-green-hover transition-all no-underline w-fit">Learn More →</Link>
                            <div className="card-accent"></div>
                        </div>

                        <div className="ministry-card rounded-2xl p-10">
                            <i className="fas fa-music text-4xl text-cfh-gold mb-6"></i>
                            <h3 className="text-2xl font-bold text-white mb-4">Worship Ministry</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">Dedicated to creating an atmosphere where people can encounter God through worship, media, and organized service. This is the heartbeat of our Sunday experience.</p>
                            <ul className="list-disc list-inside text-gray-300 mb-8 space-y-1 flex-grow">
                                <li>Music, Vocals, and Band</li>
                                <li>Media & Production Team</li>
                                <li>Ushering & Hospitality</li>
                            </ul>
                            <Link to="/ministries/praise" className="px-6 py-3 bg-cfh-green text-white font-bold rounded-xl text-center hover:bg-cfh-green-hover transition-all no-underline w-fit">Join the Team →</Link>
                            <div className="card-accent"></div>
                        </div>

                        <div className="ministry-card rounded-2xl p-10">
                            <i className="fas fa-layer-group text-4xl text-cfh-gold mb-6"></i>
                            <h3 className="text-2xl font-bold text-white mb-4">Empowerment (DARAJA)</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">A discipleship and development initiative aimed at empowering men, women, and youth spiritually, economically, and socially to reach their God-given potential.</p>
                            <ul className="list-disc list-inside text-gray-300 mb-8 space-y-1 flex-grow">
                                <li>Women's Empowerment Network</li>
                                <li>Men's Discipleship Groups</li>
                                <li>Youth & Young Adults (YAYA)</li>
                            </ul>
                            <Link to="/ministries/join" className="px-6 py-3 bg-cfh-green text-white font-bold rounded-xl text-center hover:bg-cfh-green-hover transition-all no-underline w-fit">Get Involved →</Link>
                            <div className="card-accent"></div>
                        </div>

                        <div className="ministry-card rounded-2xl p-10">
                            <i className="fas fa-child text-4xl text-cfh-gold mb-6"></i>
                            <h3 className="text-2xl font-bold text-white mb-4">Kids Connect</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">Our ministry dedicated to training up the next generation in a safe, fun, and exciting environment. We offer age-appropriate Bible lessons and activities for all children.</p>
                            <ul className="list-disc list-inside text-gray-300 mb-8 space-y-1 flex-grow">
                                <li>Sunday School (Ages 3-12)</li>
                                <li>Vacation Bible School (VBS)</li>
                                <li>Secure Check-in & Child Protection</li>
                            </ul>
                            <Link to="/ministries/children" className="px-6 py-3 bg-cfh-green text-white font-bold rounded-xl text-center hover:bg-cfh-green-hover transition-all no-underline w-fit">See Classes →</Link>
                            <div className="card-accent"></div>
                        </div>

                        <div className="ministry-card rounded-2xl p-10">
                            <i className="fas fa-people-group text-4xl text-cfh-gold mb-6"></i>
                            <h3 className="text-2xl font-bold text-white mb-4">Hope Cells (Small Groups)</h3>
                            <p className="text-gray-400 mb-6 leading-relaxed">This is where church becomes family. Hope Cells are weekly gatherings of 5-10 people in homes to share life, study the Word, pray together, and grow in intimacy with Christ.</p>
                            <ul className="list-disc list-inside text-gray-300 mb-8 space-y-1 flex-grow">
                                <li>Weekly Bible Study</li>
                                <li>Fellowship and Accountability</li>
                                <li>Prayer and Pastoral Care</li>
                            </ul>
                            <Link to="/ministries/hope" className="px-6 py-3 bg-cfh-green text-white font-bold rounded-xl text-center hover:bg-cfh-green-hover transition-all no-underline w-fit">Find a Cell →</Link>
                            <div className="card-accent"></div>
                        </div>

                        <div className="ministry-card rounded-2xl p-10 text-center border-b-0">
                            <i className="fas fa-bolt text-6xl text-cfh-gold mb-6 animate-pulse"></i>
                            <h3 className="text-3xl font-bold text-white mb-4">Don't Know Where to Start?</h3>
                            <p className="text-gray-400 mb-8 flex-grow">We're here to help you discover your spiritual gifts and find the perfect fit to serve God and the community.</p>
                            <Link to="/contact" className="inline-block px-8 py-4 bg-cfh-gold text-cfh-dark font-bold rounded-xl shadow-xl hover:bg-cfh-gold-hover transition-all no-underline">Talk to a Leader</Link>
                            <div className="card-accent"></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-cfh-dark-card/90 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-3 border border-white/5">
                        <div className="lg:col-span-2 p-8 md:p-12 border-r border-gray-700">
                            <h2 className="text-4xl font-extrabold text-white mb-6 border-b-2 border-cfh-green/50 pb-3">Upcoming Church Events</h2>
                            <div className="space-y-6">
                                <div className="flex items-start bg-cfh-dark p-4 rounded-lg shadow-md border-l-4 border-cfh-gold">
                                    <i className="fas fa-calendar-alt text-2xl text-cfh-green mr-4 mt-1"></i>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">Annual Prayer Conference: Reignite</h3>
                                        <p className="text-cfh-gold text-sm font-semibold">Dec 15 - 17, 2025 | 7:00 PM Daily</p>
                                        <p className="text-gray-400 mt-1">Three days of intense prayer, fasting, and worship to start the new year in faith.</p>
                                    </div>
                                </div>
                                <div className="flex items-start bg-cfh-dark p-4 rounded-lg shadow-md border-l-4 border-cfh-gold">
                                    <i className="fas fa-gift text-2xl text-cfh-green mr-4 mt-1"></i>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">Community Christmas Outreach</h3>
                                        <p className="text-cfh-gold text-sm font-semibold">Dec 24, 2025 | 10:00 AM</p>
                                        <p className="text-gray-400 mt-1">Join us to distribute gifts and meals to families in the Ruiru community.</p>
                                    </div>
                                </div>
                                <div className="flex items-start bg-cfh-dark p-4 rounded-lg shadow-md border-l-4 border-cfh-gold">
                                    <i className="fas fa-graduation-cap text-2xl text-cfh-green mr-4 mt-1"></i>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">New Believers Class Sign-ups</h3>
                                        <p className="text-cfh-gold text-sm font-semibold">Starts Jan 7, 2026</p>
                                        <p className="text-gray-400 mt-1">A four-week course covering the fundamentals of Christian life and faith.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-1 p-8 md:p-12 text-center flex flex-col justify-center bg-gradient-to-br from-cfh-green/20 to-cfh-dark">
                            <i className="fas fa-seedling text-7xl text-cfh-gold mb-6 animate-bounce"></i>
                            <h3 className="text-3xl font-extrabold text-white mb-3">CFH Mizizi</h3>
                            <p className="text-gray-300 mb-6">Take the next step in leadership and mentorship through our dedicated discipleship track.</p>
                            <Link to="/ministries/mizizi" className="px-8 py-4 bg-cfh-gold text-cfh-dark font-bold text-xl rounded-xl shadow-xl hover:bg-cfh-gold-hover transition-all no-underline transform hover:scale-105 inline-block">
                                Visit Mizizi Now <i className="fas fa-external-link-alt ml-2"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Ministries;
