import React from 'react';

const MiziziRegister = () => {
    return (
        <React.Fragment>
            <video autoPlay muted loop playsInline className="fixed top-0 left-0 w-full h-full object-cover z-[-1] opacity-10">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <main className="min-h-screen py-24 flex items-center justify-center">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto">
                        <div className="bg-gray-800/90 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl border border-white/5">
                            <div className="text-center mb-10">
                                <h1 className="text-4xl md:text-5xl font-extrabold text-cfh-green mb-4">Join the Mizizi Class 🌱</h1>
                                <p className="text-gray-400 text-lg mb-6">Secure your spot for the upcoming discipleship journey.</p>
                                <div className="inline-block px-6 py-2 bg-cfh-green/10 border border-cfh-green rounded-full text-cfh-green font-bold">
                                    <i className="fas fa-calendar-alt mr-2"></i> Next Class Starts: Sunday, October 20, 2025
                                </div>
                            </div>

                            <form action="https://formspree.io/f/mvgerykj" method="POST" className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-300 font-bold mb-2">First Name <span className="text-red-500">*</span></label>
                                        <input type="text" name="firstName" required className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-300 font-bold mb-2">Last Name <span className="text-red-500">*</span></label>
                                        <input type="text" name="lastName" required className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-gray-300 font-bold mb-2">Email Address <span className="text-red-500">*</span></label>
                                    <input type="email" name="_replyto" placeholder="you@example.com" required className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-gray-300 font-bold mb-2">Phone Number <span className="text-red-500">*</span></label>
                                        <input type="tel" name="phone" placeholder="e.g., 0712 345 678" required pattern="[0-9]{10}" className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-300 font-bold mb-2">Current Location / Area</label>
                                        <input type="text" name="location" placeholder="e.g., Ruiru, Nairobi" className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition" />
                                    </div>
                                </div>

                                <hr className="border-gray-700 my-6" />

                                <div>
                                    <label className="block text-gray-300 font-bold mb-2">Are you currently a member of CFH Chapel? <span className="text-red-500">*</span></label>
                                    <select name="isMember" required className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition appearance-none cursor-pointer">
                                        <option value="" disabled selected>Choose...</option>
                                        <option value="yes">Yes, I am a member</option>
                                        <option value="no">No, I am new to CFH Chapel</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-gray-300 font-bold mb-2">Why do you want to join Mizizi? (Optional)</label>
                                    <textarea name="motivation" rows="3" placeholder="Tell us what you hope to gain from the program." className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition"></textarea>
                                </div>

                                <div className="flex items-start">
                                    <input type="checkbox" id="privacyCheck" name="privacyCheck" required className="mt-1 w-5 h-5 text-cfh-green rounded focus:ring-cfh-green bg-gray-900 border-gray-600 accent-cfh-green" />
                                    <label htmlFor="privacyCheck" className="ml-3 text-sm text-gray-400">
                                        I confirm the details provided are accurate and agree to be contacted by the CFH Discipleship team. <span className="text-red-500">*</span>
                                    </label>
                                </div>

                                <div className="pt-6 text-center">
                                    <button type="submit" className="w-full md:w-auto px-10 py-4 bg-cfh-gold text-cfh-dark font-extrabold rounded-full hover:bg-cfh-gold-hover transition transform hover:scale-105 shadow-xl text-lg flex items-center justify-center mx-auto">
                                        <i className="fas fa-leaf mr-2"></i> Register Now
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </React.Fragment>
    );
};

export default MiziziRegister;
