import React from 'react';
import { Link } from 'react-router-dom';

const Praise = () => {
    return (
        <React.Fragment>
            <video autoPlay muted loop className="fixed top-0 left-0 w-full h-full object-cover z-[-1] opacity-15">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <main>
                <section className="py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">Worship & <span className="text-cfh-gold">Praise</span></h1>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                            We believe worship is a lifestyle, not just a song. Join us as we create an atmosphere where the presence of God is felt and lives are transformed.
                        </p>
                    </div>
                </section>

                <section className="pb-24">
                    <div className="container mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-white uppercase tracking-widest border-b-2 border-cfh-green inline-block pb-2">Where Can You Serve?</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <div className="bg-gray-800/70 backdrop-blur-md border border-white/10 p-8 rounded-3xl text-center hover:border-cfh-green/50 hover:-translate-y-2 transition duration-300">
                                <div className="w-16 h-16 bg-cfh-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <i className="fas fa-microphone-alt text-3xl text-cfh-green"></i>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Vocalists</h3>
                                <p className="text-gray-400 mb-6">If you have been gifted with a voice to lead others in song, our Praise team and Choir are looking for you.</p>
                                <span className="text-xs font-bold text-cfh-gold uppercase">Audition Required</span>
                            </div>

                            <div className="bg-gray-800/70 backdrop-blur-md border border-white/10 p-8 rounded-3xl text-center hover:border-cfh-green/50 hover:-translate-y-2 transition duration-300">
                                <div className="w-16 h-16 bg-cfh-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <i className="fas fa-guitar text-3xl text-cfh-green"></i>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Instrumentalists</h3>
                                <p className="text-gray-400 mb-6">Whether it's keys, drums, bass, or lead guitar, we need skilled hands to help craft our sound.</p>
                                <span className="text-xs font-bold text-cfh-gold uppercase">Skill Assessment Required</span>
                            </div>

                            <div className="bg-gray-800/70 backdrop-blur-md border border-white/10 p-8 rounded-3xl text-center hover:border-cfh-green/50 hover:-translate-y-2 transition duration-300">
                                <div className="w-16 h-16 bg-cfh-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <i className="fas fa-desktop text-3xl text-cfh-green"></i>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Media & Sound</h3>
                                <p className="text-gray-400 mb-6">Serve behind the scenes managing sound engineering, live streaming, and visual projections.</p>
                                <span className="text-xs font-bold text-cfh-gold uppercase">Training Provided</span>
                            </div>
                        </div>

                        <div className="mt-20 bg-gray-800/70 backdrop-blur-md border-l-8 border-cfh-gold max-w-4xl mx-auto p-10 rounded-3xl text-center">
                            <h2 className="text-3xl font-extrabold text-white mb-4">Feeling the Call?</h2>
                            <p className="text-gray-300 text-lg mb-8">If you're ready to use your talents for God's glory, click the button below to fill out our volunteer interest form.</p>
                            <Link to="/ministries/worship/register" className="inline-block px-10 py-4 bg-cfh-gold text-cfh-dark font-extrabold rounded-full hover:bg-cfh-gold-hover transition-all transform hover:scale-105 shadow-xl no-underline">
                                JOIN THE WORSHIP MINISTRY <i className="fas fa-arrow-right ml-2"></i>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </React.Fragment>
    );
};

export default Praise;
