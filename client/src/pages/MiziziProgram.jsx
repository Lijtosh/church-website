import React from 'react';
import { Link } from 'react-router-dom';

const MiziziProgram = () => {
    return (
        <React.Fragment>
            <video autoPlay muted loop playsInline className="fixed top-0 left-0 w-full h-full object-cover z-0 opacity-15">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>
            <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-0"></div>

            <header className="relative z-10 min-h-[80vh] flex flex-col items-center justify-center text-center text-white pt-20">
                <div className="container px-4">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight">
                        <span className="text-cfh-green">🌱</span> Get Rooted in Christ, Live Fruitfully
                    </h1>
                    <p className="text-xl md:text-2xl font-light max-w-4xl mx-auto mb-10 text-gray-200">
                        Mizizi is a 16-week discipleship journey designed to help you deepen your faith, discover your purpose, and grow in a supportive community.
                    </p>
                    <a href="#register-cta" className="inline-block px-10 py-4 bg-cfh-gold text-cfh-dark font-bold text-xl rounded-full shadow-lg hover:bg-cfh-gold-hover transition transform hover:scale-105 no-underline">
                        👉 Join the Next Class Now
                    </a>
                </div>
            </header>

            <main className="relative z-10">
                <section className="py-20 bg-gray-900 border-b border-gray-800">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-cfh-green">
                            Mizizi means “roots” — and every disciple needs deep roots.
                        </h2>
                        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
                            This program focuses on the five essential pillars of Christian growth, ensuring your foundation is unshakable.
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 justify-center">
                            {[
                                { icon: "fa-book-bible", title: "Scripture" },
                                { icon: "fa-hands-praying", title: "Prayer" },
                                { icon: "fa-user-group", title: "Community" },
                                { icon: "fa-hand-holding-heart", title: "Service" },
                                { icon: "fa-gift", title: "Gifts" }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-gray-800 p-6 rounded-xl shadow-lg hover:-translate-y-2 transition duration-300">
                                    <div className="w-16 h-16 bg-cfh-green text-white rounded-full flex items-center justify-center text-3xl mx-auto mb-4 shadow-md">
                                        <i className={`fas ${item.icon}`}></i>
                                    </div>
                                    <p className="font-bold text-white mb-0">{item.title}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-12">
                            Your Investment in Faith: What You Will Gain.
                        </h2>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <img src="/Static/JPG/Hope.webp" alt="Community" className="rounded-xl shadow-2xl w-full object-cover" />
                            </div>
                            <div>
                                <ul className="space-y-6">
                                    {[
                                        { title: "Deep Connection", desc: "Establish strong, consistent habits of prayer and Bible study." },
                                        { title: "Clarity of Purpose", desc: "Discover your unique spiritual gifts and where you fit in God's plan." },
                                        { title: "Lasting Community", desc: "Build authentic, supportive relationships in a dedicated small group." },
                                        { title: "Practical Application", desc: "Learn how to apply biblical principles to your job, family, and finances." }
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <i className="fas fa-check-circle text-cfh-green text-3xl mr-4 mt-1"></i>
                                            <div>
                                                <h4 className="text-xl font-bold text-white">{item.title}</h4>
                                                <p className="text-gray-400">{item.desc}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-10 text-center lg:text-left">
                                    <a href="#register-cta" className="inline-block px-8 py-4 bg-cfh-gold text-cfh-dark font-bold text-lg rounded-full shadow-lg hover:bg-cfh-gold-hover transition transform hover:scale-105 no-underline">
                                        Register & Start Growing
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-20 bg-gray-800">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">Simple. Practical. Transformational.</h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                            <div className="bg-gray-900 p-8 rounded-xl shadow-lg border-t-4 border-cfh-green">
                                <i className="fas fa-calendar-alt text-cfh-green text-5xl mb-4"></i>
                                <h4 className="text-xl font-bold text-white mb-2">16 Weeks</h4>
                                <p className="text-gray-400">One weekly session (in-person or online) with homework and reflection.</p>
                            </div>
                            <div className="bg-gray-900 p-8 rounded-xl shadow-lg border-t-4 border-cfh-green">
                                <i className="fas fa-users-line text-cfh-green text-5xl mb-4"></i>
                                <h4 className="text-xl font-bold text-white mb-2">Small Group Focus</h4>
                                <p className="text-gray-400">Intimate groups of 8-12 for deep sharing, accountability, and prayer.</p>
                            </div>
                            <div className="bg-gray-900 p-8 rounded-xl shadow-lg border-t-4 border-cfh-green">
                                <i className="fas fa-book-open text-cfh-green text-5xl mb-4"></i>
                                <h4 className="text-xl font-bold text-white mb-2">Dedicated Guidebook</h4>
                                <p className="text-gray-400">Receive the Mizizi Manual to guide your weekly study and growth.</p>
                            </div>
                        </div>

                        <div className="max-w-4xl mx-auto">
                            <h4 className="text-xl font-bold text-cfh-green mb-6 uppercase tracking-widest">Need more convincing?</h4>
                            <div className="aspect-video bg-black rounded-3xl shadow-2xl relative overflow-hidden">
                                <iframe className="absolute top-0 left-0 w-full h-full" src="https://www.youtube.com/embed/nw_DOIEa2EU" title="Mizizi Program Explainer Video" allowFullScreen></iframe>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="register-cta" className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="bg-gray-800/90 p-10 md:p-16 rounded-3xl shadow-2xl text-center border-2 border-white/5">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ready to Plant Your Faith?</h2>
                            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
                                The next Mizizi class is forming now. Spaces are limited to maintain high quality and small group intimacy. Don’t miss your opportunity!
                            </p>

                            <div className="flex flex-col md:flex-row justify-center gap-4">
                                <Link to="/ministries/mizizi/register" className="px-10 py-4 bg-cfh-gold text-cfh-dark font-bold text-xl rounded-full shadow-lg hover:bg-cfh-gold-hover transition transform hover:scale-105 no-underline flex items-center justify-center">
                                    <i className="fas fa-check-circle mr-2"></i> Secure My Spot
                                </Link>
                                <Link to="/contact" className="px-10 py-4 border-2 border-cfh-green text-cfh-green font-bold text-xl rounded-full hover:bg-cfh-green hover:text-white transition transform hover:scale-105 no-underline flex items-center justify-center">
                                    Questions? Contact Us
                                </Link>
                            </div>
                            <div className="mt-8 text-gray-500">
                                <small className="uppercase tracking-widest font-bold">Next Class Start Date: October 20, 2025</small>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </React.Fragment>
    );
};

export default MiziziProgram;
