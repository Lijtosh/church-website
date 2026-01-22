import React from 'react';

const Hope = () => {
    return (
        <React.Fragment>
            <video autoPlay muted loop className="fixed top-0 left-0 w-full h-full object-cover z-[-1] opacity-20">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <main className="py-16 px-4 pt-32">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Join a <span className="text-cfh-gold">Hope Cell</span></h1>
                        <p className="text-gray-300 text-lg">Finding community is finding home. Register to join a fellowship near you.</p>
                    </div>

                    <div className="bg-gray-800/80 backdrop-blur-md border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
                        <form action="https://formspree.io/f/mbdrlpjn" method="POST" className="space-y-8">

                            <div>
                                <h3 className="text-cfh-green font-bold uppercase tracking-widest text-sm mb-6 border-b border-white/10 pb-2">Personal Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                                        <input type="text" name="name" required className="w-full rounded-xl bg-gray-900 border-0 py-3 px-4 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold outline-none transition" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                                        <input type="tel" name="phone" required className="w-full rounded-xl bg-gray-900 border-0 py-3 px-4 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold outline-none transition" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-cfh-green font-bold uppercase tracking-widest text-sm mb-6 border-b border-white/10 pb-2">Location & Connection</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Residential Area (e.g., Ruiru, Kimbo, Githurai)</label>
                                        <input type="text" name="location" required className="w-full rounded-xl bg-gray-900 border-0 py-3 px-4 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold outline-none transition" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">Preferred Cell Type</label>
                                        <select name="cell-type" className="w-full rounded-xl bg-gray-900 border-0 py-3 px-4 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold outline-none transition appearance-none cursor-pointer">
                                            <option value="General">General Fellowship</option>
                                            <option value="Youth">Youth (Teens & Young Adults)</option>
                                            <option value="Men">Men's Fellowship</option>
                                            <option value="Women">Women's Fellowship</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Are you currently a member of CFH Chapel?</label>
                                <div className="flex space-x-6">
                                    <label className="flex items-center cursor-pointer">
                                        <input type="radio" name="member" value="Yes" className="w-4 h-4 text-cfh-green focus:ring-cfh-green accent-cfh-green" />
                                        <span className="ml-2 text-gray-300">Yes</span>
                                    </label>
                                    <label className="flex items-center cursor-pointer">
                                        <input type="radio" name="member" value="No" className="w-4 h-4 text-cfh-green focus:ring-cfh-green accent-cfh-green" />
                                        <span className="ml-2 text-gray-300">No (Visiting)</span>
                                    </label>
                                </div>
                            </div>

                            <button type="submit" className="w-full py-4 bg-cfh-gold text-cfh-dark font-extrabold rounded-xl hover:bg-cfh-gold-hover transition-all transform hover:scale-[1.02] shadow-xl text-lg flex items-center justify-center">
                                SUBMIT REGISTRATION <i className="fas fa-chevron-right ml-2"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </React.Fragment>
    );
};

export default Hope;
