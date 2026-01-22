import React from 'react';
import { Link } from 'react-router-dom';

const Mizizi = () => {
    return (
        <React.Fragment>
            <video autoPlay muted loop playsInline className="fixed top-0 left-0 w-full h-full object-cover z-[-1] opacity-15">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <main>
                <section className="py-20 md:py-32 relative">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
                            <span className="text-cfh-green">🌱</span> Get Rooted in Christ
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
                            Mizizi is a 16-week discipleship journey designed to help you deepen your faith, discover your purpose, and grow in a supportive community.
                        </p>
                        <Link to="/ministries/mizizi/program" className="inline-block px-10 py-4 bg-cfh-gold text-cfh-dark font-extrabold rounded-full hover:bg-cfh-gold-hover transition-all transform hover:scale-105 shadow-2xl no-underline">
                            JOIN THE NEXT MIZIZI CLASS <i className="fas fa-arrow-right ml-2"></i>
                        </Link>
                    </div>
                </section>

                <section className="py-20 bg-gray-900/60 backdrop-blur-sm border-y border-white/5">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8">
                            Mizizi means <span className="text-cfh-green">“roots”</span> — and every disciple needs deep roots.
                        </h2>
                        <p className="text-lg text-gray-400 max-w-4xl mx-auto mb-16">
                            The Mizizi Program is not just a class — it’s a life-changing experience. Over 16 weeks, you will walk through key foundations of Christian living, from understanding your identity in Christ to applying your faith in everyday life.
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                            {[
                                { icon: "fa-book-bible", title: "Scripture" },
                                { icon: "fa-hands-praying", title: "Prayer" },
                                { icon: "fa-user-group", title: "Community" },
                                { icon: "fa-hand-holding-heart", title: "Service" },
                                { icon: "fa-gift", title: "Gifts" }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-gray-800/70 p-6 rounded-2xl border border-white/10 hover:-translate-y-2 hover:bg-cfh-green/10 hover:border-cfh-green transition duration-300">
                                    <i className={`fas ${item.icon} text-3xl text-cfh-green mb-4`}></i>
                                    <p className="font-bold uppercase tracking-widest text-sm text-white">{item.title}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col lg:flex-row items-center gap-16">
                            <div className="lg:w-1/2">
                                <img src="/Static/JPG/Mizizi-Logo-copy.png" alt="Mizizi Discipleship" className="rounded-3xl shadow-2xl border border-white/10 ring-8 ring-white/5 w-full bg-white/5" />
                            </div>
                            <div className="lg:w-1/2">
                                <h2 className="text-4xl font-extrabold text-white mb-8">Faith is fruitful when it’s rooted.</h2>
                                <ul className="space-y-6 list-none p-0">
                                    <li className="flex items-start text-gray-300"><i className="fas fa-leaf text-cfh-green mt-1 mr-4 text-xl"></i><span>Strengthen your relationship with God through prayer & Scripture.</span></li>
                                    <li className="flex items-start text-gray-300"><i className="fas fa-leaf text-cfh-green mt-1 mr-4 text-xl"></i><span>Discover your true identity and purpose in Christ.</span></li>
                                    <li className="flex items-start text-gray-300"><i className="fas fa-leaf text-cfh-green mt-1 mr-4 text-xl"></i><span>Build lasting relationships in a small group community.</span></li>
                                    <li className="flex items-start text-gray-300"><i className="fas fa-leaf text-cfh-green mt-1 mr-4 text-xl"></i><span>Develop habits of generosity, holiness, and service.</span></li>
                                </ul>
                                <Link to="/ministries/mizizi/program" className="mt-10 inline-block px-8 py-3 bg-cfh-green text-white font-bold rounded-xl hover:bg-cfh-green-hover transition-all no-underline shadow-lg">Register Today</Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-20 bg-gray-800/50 backdrop-blur-md">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-4xl font-extrabold text-white mb-16">Simple. Practical. Transformational.</h2>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
                            {[
                                { icon: "fa-calendar-alt", title: "16 Weeks", desc: "Weekly 1-hour gatherings, focused commitment." },
                                { icon: "fa-users-line", title: "Small Groups", desc: "Share, reflect, and grow together in intimacy." },
                                { icon: "fa-book-open", title: "Guidebook", desc: "The Mizizi manual keeps you engaged and learning." },
                                { icon: "fa-hands", title: "Practical Growth", desc: "Weekly challenges and accountability for action." }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-gray-800/70 p-8 rounded-2xl border border-white/10">
                                    <i className={`fas ${item.icon} text-cfh-gold text-4xl mb-6`}></i>
                                    <h4 className="text-xl font-bold mb-2 text-white">{item.title}</h4>
                                    <p className="text-gray-400 text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="max-w-4xl mx-auto">
                            <h4 className="text-2xl font-bold text-cfh-green mb-6 uppercase tracking-widest">Want a quick overview?</h4>
                            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/5 relative bg-black">
                                <iframe className="w-full h-full absolute top-0 left-0" src="https://www.youtube.com/embed/nw_DOIEa2EU" title="Mizizi Program Explainer Video" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-24">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white text-center mb-16">Lives Changed Through <span className="text-cfh-green">Mizizi</span></h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-gray-800/70 p-10 rounded-3xl border-l-8 border-cfh-green relative">
                                <i className="fas fa-quote-left text-4xl text-white/10 absolute top-6 left-6"></i>
                                <p className="text-xl italic text-gray-200 mb-6">"Mizizi helped me build daily prayer habits and grow in confidence as a believer."</p>
                                <p className="text-cfh-green font-bold">— Miriam, 2024 Class</p>
                            </div>
                            <div className="bg-gray-800/70 p-10 rounded-3xl border-l-8 border-cfh-green relative">
                                <i className="fas fa-quote-left text-4xl text-white/10 absolute top-6 left-6"></i>
                                <p className="text-xl italic text-gray-200 mb-6">"Through Mizizi, I discovered my spiritual gifts and now serve with purpose in my church."</p>
                                <p className="text-cfh-green font-bold">— Kevin, 2025 Class</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-24 bg-gray-900/80">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <div className="bg-gray-800/80 p-12 rounded-[3rem] text-center border-t-8 border-cfh-gold backdrop-blur-xl">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Take the Next Step</h2>
                            <p className="text-xl text-gray-400 mb-10">Don’t just attend church — be connected and live fruitfully. Join the next Mizizi Program and experience the change.</p>
                            <div className="flex flex-col md:flex-row justify-center gap-6">
                                <Link to="/ministries/mizizi/program" className="px-10 py-4 bg-cfh-gold text-cfh-dark font-black rounded-xl hover:bg-cfh-gold-hover transition-all no-underline shadow-lg">JOIN MIZIZI NOW</Link>
                                <a href="mailto:cfhmin@gmail.com" className="px-10 py-4 border-2 border-cfh-green text-cfh-green font-black rounded-xl hover:bg-cfh-green hover:text-white transition-all no-underline">CONTACT US</a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </React.Fragment>
    );
};

export default Mizizi;
