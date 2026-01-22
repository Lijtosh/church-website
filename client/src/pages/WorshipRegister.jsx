import React from 'react';

const WorshipRegister = () => {
    return (
        <React.Fragment>
            <video autoPlay muted loop playsInline className="bg-video">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <main className="py-24 md:py-32 animate-in relative z-10">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-12">
                        <span className="inline-block py-1 px-3 rounded-full bg-cfh-gold/10 border border-cfh-gold/20 text-cfh-gold text-xs font-bold tracking-widest uppercase mb-4">Join the Ministry</span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 drop-shadow-lg">
                            Worship Team <span className="text-transparent bg-clip-text bg-gradient-to-r from-cfh-gold to-yellow-200">Application</span>
                        </h1>
                        <p className="text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
                            "God is Spirit, and those who worship Him must worship in spirit and truth." — John 4:24
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto">
                        <div className="bg-gray-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden group">
                            {/* Decorative gradient blob */}
                            <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-cfh-gold/5 rounded-full blur-3xl group-hover:bg-cfh-gold/10 transition-all duration-700"></div>

                            <form action="https://formspree.io/f/mzdpzkqd" method="POST" className="space-y-8 relative z-10">

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="relative group/input">
                                        <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2 ml-1">Full Name</label>
                                        <div className="relative">
                                            <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-cfh-gold transition-colors"></i>
                                            <input type="text" name="name" required placeholder="John Doe" className="w-full rounded-xl bg-white/5 border border-white/10 py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:bg-white/10 focus:border-cfh-gold/50 focus:ring-2 focus:ring-cfh-gold/20 transition-all outline-none" />
                                        </div>
                                    </div>
                                    <div className="relative group/input">
                                        <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2 ml-1">Phone Number</label>
                                        <div className="relative">
                                            <i className="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-cfh-gold transition-colors"></i>
                                            <input type="tel" name="phone" required placeholder="+254 7..." className="w-full rounded-xl bg-white/5 border border-white/10 py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:bg-white/10 focus:border-cfh-gold/50 focus:ring-2 focus:ring-cfh-gold/20 transition-all outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="relative group/input">
                                        <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2 ml-1">Primary Area</label>
                                        <div className="relative">
                                            <i className="fas fa-music absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-cfh-gold transition-colors"></i>
                                            <select name="role" required className="w-full rounded-xl bg-white/5 border border-white/10 py-3 pl-11 pr-4 text-white focus:bg-white/10 focus:border-cfh-gold/50 focus:ring-2 focus:ring-cfh-gold/20 transition-all outline-none appearance-none cursor-pointer">
                                                <option value="" disabled selected className="bg-gray-900 text-gray-400">Select your area</option>
                                                <option value="vocalist" className="bg-gray-900">Vocalist</option>
                                                <option value="keyboard" className="bg-gray-900">Keyboardist</option>
                                                <option value="guitarist" className="bg-gray-900">Guitarist</option>
                                                <option value="drummer" className="bg-gray-900">Drummer</option>
                                                <option value="bass" className="bg-gray-900">Bass Guitarist</option>
                                                <option value="media" className="bg-gray-900">Media/Sound Tech</option>
                                            </select>
                                            <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none text-xs"></i>
                                        </div>
                                    </div>
                                    <div className="relative group/input">
                                        <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2 ml-1">Years of Experience</label>
                                        <div className="relative">
                                            <i className="fas fa-clock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-cfh-gold transition-colors"></i>
                                            <input type="text" name="experience" required placeholder="e.g. 2 years" className="w-full rounded-xl bg-white/5 border border-white/10 py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:bg-white/10 focus:border-cfh-gold/50 focus:ring-2 focus:ring-cfh-gold/20 transition-all outline-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="relative group/input">
                                    <label className="block text-xs font-bold text-cfh-green uppercase tracking-widest mb-2 ml-1">Musical Journey / Experience</label>
                                    <div className="relative">
                                        <i className="fas fa-pen absolute left-4 top-4 text-gray-400 group-focus-within/input:text-cfh-gold transition-colors"></i>
                                        <textarea name="experience_detail" rows="4" placeholder="Tell us about your background, testimony, or other instruments you play..." className="w-full rounded-xl bg-white/5 border border-white/10 py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:bg-white/10 focus:border-cfh-gold/50 focus:ring-2 focus:ring-cfh-gold/20 transition-all outline-none resize-none"></textarea>
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-cfh-gold/5 border border-cfh-gold/20 flex items-start space-x-3">
                                    <i className="fas fa-info-circle text-cfh-gold mt-1.5 shrink-0"></i>
                                    <p className="text-sm text-gray-300 leading-relaxed">After reviewing your application, our worship leader will reach out to schedule an audition or a brief meeting to get to know you better.</p>
                                </div>

                                <button type="submit" className="w-full py-4 bg-gradient-to-r from-cfh-gold to-[#e0a800] text-cfh-dark font-extrabold rounded-xl hover:shadow-[0_0_20px_rgba(255,193,7,0.4)] hover:brightness-110 transition-all transform hover:-translate-y-1 shadow-xl text-lg flex items-center justify-center group/btn relative overflow-hidden">
                                    <span className="relative z-10 flex items-center">SUBMIT APPLICATION <i className="fas fa-paper-plane ml-2 group-hover/btn:translate-x-1 transition-transform"></i></span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </React.Fragment>
    );
};

export default WorshipRegister;
