import React from 'react';
import { Link } from 'react-router-dom';

const Outreach = () => {
    return (
        <React.Fragment>
            <video autoPlay muted loop className="fixed top-0 left-0 w-full h-full object-cover z-[-10] opacity-35 filter grayscale-[30%] contrast-110">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <main>
                <section className="py-24 text-center border-b border-white/5 bg-gray-900/60 backdrop-blur-sm">
                    <div className="container mx-auto px-4">
                        <span className="text-cfh-gold font-bold tracking-widest uppercase mb-4 block">Our Impact</span>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">Outreach <span className="text-cfh-green">(Ministry)</span></h1>
                        <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
                            Sharing the hope of Christ beyond our walls. We are committed to serving the Ruiru community and beyond through tangible acts of love and the message of the Gospel.
                        </p>
                    </div>
                </section>

                <section className="py-20 bg-gray-900/50">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-4xl font-bold text-white mb-6">Why We Connect</h2>
                                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                    At CFH Chapel, we believe that faith without works is dead. Our Outreach Ministry is the hands and feet of Jesus, reaching out to those in need, the lost, and the broken-hearted.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start bg-gray-900/50 p-6 rounded-xl border border-white/5">
                                        <div className="bg-cfh-green/20 p-4 rounded-lg mr-4 text-cfh-green flex-shrink-0">
                                            <i className="fas fa-utensils text-2xl"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white">Feeding Programs</h4>
                                            <p className="text-gray-400">Regularly providing meals and essential supplies to vulnerable families in our local area.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start bg-gray-900/50 p-6 rounded-xl border border-white/5">
                                        <div className="bg-cfh-green/20 p-4 rounded-lg mr-4 text-cfh-green flex-shrink-0">
                                            <i className="fas fa-bullhorn text-2xl"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white">Evangelism Missions</h4>
                                            <p className="text-gray-400">Door-to-door and open-air missions aimed at sharing the Gospel message with clarity and love.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start bg-gray-900/50 p-6 rounded-xl border border-white/5">
                                        <div className="bg-cfh-green/20 p-4 rounded-lg mr-4 text-cfh-green flex-shrink-0">
                                            <i className="fas fa-graduation-cap text-2xl"></i>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-white">Mentorship & Skills</h4>
                                            <p className="text-gray-400">Empowering the youth with life skills and spiritual guidance to break cycles of poverty.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-900 p-10 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-md">
                                <h3 className="text-2xl font-bold text-white mb-4">How Can You Help?</h3>
                                <p className="text-gray-400 mb-8">Whether through your time, your resources, or your prayers, you can make a difference in someone's life today.</p>

                                <div className="space-y-4">
                                    <Link to="/contact" className="block w-full py-4 bg-cfh-green text-white text-center font-bold rounded-xl hover:bg-cfh-green-hover transition transform hover:scale-105 no-underline shadow-lg shadow-cfh-green/20">
                                        Volunteer for Next Mission
                                    </Link>
                                    <Link to="/give" className="block w-full py-4 border border-cfh-gold text-cfh-gold text-center font-bold rounded-xl hover:bg-cfh-gold hover:text-cfh-dark transition transform hover:scale-105 no-underline">
                                        Donate to Outreach Fund
                                    </Link>
                                </div>

                                <div className="mt-8 pt-8 border-t border-gray-700 text-center">
                                    <p className="text-sm text-gray-500 italic">"Go into all the world and preach the gospel to all creation." - Mark 16:15</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </React.Fragment>
    );
};

export default Outreach;
