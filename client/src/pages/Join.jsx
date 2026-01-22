import React from 'react';

const Join = () => {
    return (
        <React.Fragment>
            <video autoPlay muted loop className="fixed top-0 left-0 w-full h-full object-cover z-[-1] opacity-20 pointer-events-none">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <main className="min-h-screen pt-24 pb-16">
                <section className="py-16 md:py-24">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto text-center mb-12">
                            <i className="fas fa-hand-holding-heart text-5xl text-cfh-gold mb-6"></i>
                            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">Serve With <span className="text-cfh-green">Purpose</span></h1>
                            <p className="text-xl text-gray-300">Ready to make an impact? Join a ministry team today and let's build the Kingdom together.</p>
                        </div>

                        <div className="max-w-2xl mx-auto">
                            <div className="form-container rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 bg-gray-800/80 backdrop-blur-md">
                                <form action="https://formspree.io/f/movgwrrb" method="POST" className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2">Full Name</label>
                                            <input type="text" name="name" required className="w-full rounded-xl bg-gray-900 border-0 py-3 px-4 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold outline-none transition" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2">Mobile Number</label>
                                            <input type="tel" name="phone" required className="w-full rounded-xl bg-gray-900 border-0 py-3 px-4 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold outline-none transition" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2">Email Address</label>
                                            <input type="email" name="email" required className="w-full rounded-xl bg-gray-900 border-0 py-3 px-4 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold outline-none transition" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2">Select Ministry</label>
                                        <select name="ministry" required className="w-full rounded-xl bg-gray-900 border-0 py-3 px-4 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold outline-none transition cursor-pointer">
                                            <option value="" disabled selected>Choose your area of interest</option>
                                            <option value="worship">Worship & Music Ministry</option>
                                            <option value="tech">Media & Tech Team</option>
                                            <option value="youth">Youth Ministry (Teens)</option>
                                            <option value="children">Kids Connect (Children’s Ministry)</option>
                                            <option value="outreach">Outreach & Missions</option>
                                            <option value="empowerment">Empowerment (Daraja)</option>
                                            <option value="hopecells">Hope Cells</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2">Your Gifts / Message</label>
                                        <textarea name="message" rows="4" placeholder="Tell us about your experience or how you'd like to help..." className="w-full rounded-xl bg-gray-900 border-0 py-3 px-4 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold placeholder:text-gray-600 outline-none transition"></textarea>
                                    </div>

                                    <button type="submit" className="w-full py-4 bg-cfh-green text-white font-extrabold rounded-xl hover:bg-cfh-green-hover transition-all transform hover:scale-[1.02] shadow-xl text-lg flex items-center justify-center">
                                        SUBMIT VOLUNTEER INTEREST <i className="fas fa-chevron-right ml-2"></i>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-20 bg-gray-800/80 backdrop-blur-sm border-y border-white/5">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white text-center mb-16">Why Volunteer at <span className="text-cfh-gold">CFH Chapel?</span></h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            <div className="bg-gray-900/50 p-8 rounded-2xl border-t-4 border-cfh-green hover:transform hover:-translate-y-2 transition duration-300">
                                <i className="fas fa-users text-4xl text-cfh-green mb-6"></i>
                                <h3 className="text-2xl font-bold text-white mb-4">Build Community</h3>
                                <p className="text-gray-400">Serving is the best way to meet people, build lasting friendships, and become deeply connected to the church family.</p>
                            </div>
                            <div className="bg-gray-900/50 p-8 rounded-2xl border-t-4 border-cfh-green hover:transform hover:-translate-y-2 transition duration-300">
                                <i className="fas fa-heart-pulse text-4xl text-cfh-green mb-6"></i>
                                <h3 className="text-2xl font-bold text-white mb-4">Make an Impact</h3>
                                <p className="text-gray-400">Your time and talent directly contribute to changing lives, running successful services, and expanding the Kingdom of God.</p>
                            </div>
                            <div className="bg-gray-900/50 p-8 rounded-2xl border-t-4 border-cfh-green hover:transform hover:-translate-y-2 transition duration-300">
                                <i className="fas fa-star text-4xl text-cfh-green mb-6"></i>
                                <h3 className="text-2xl font-bold text-white mb-4">Grow Your Faith</h3>
                                <p className="text-gray-400">Discovering and using your spiritual gifts is a fundamental part of Christian growth and discipleship.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </React.Fragment>
    );
};

export default Join;
