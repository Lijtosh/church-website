import React from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
    return (
        <main>
            <video autoPlay muted loop className="bg-video">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <section className="py-20 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Get In Touch With <span className="text-cfh-green">CFH Chapel</span></h1>
                        <p className="mt-4 text-lg text-gray-300">We're here to help, answer questions, and pray for you. Choose the best way to connect below!</p>
                    </div>

                    <div className="mt-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className="flex flex-col form-container rounded-2xl p-8 shadow-2xl lg:col-span-1">
                            <h2 className="text-3xl font-bold text-white mb-6 border-b border-cfh-green pb-3">Contact Details</h2>
                            <div className="space-y-8 text-lg">
                                <div className="flex items-start space-x-4">
                                    <i className="fas fa-map-marker-alt text-xl text-cfh-green mt-1 w-6 text-center"></i>
                                    <div>
                                        <h3 className="font-semibold text-white">Our Location</h3>
                                        <p className="text-gray-300">Ruiru, Kenya</p>
                                        <a href="https://maps.google.com/?q=CFH+Chapel+Ruiru" target="_blank" rel="noreferrer" className="mt-1 inline-block text-cfh-green font-semibold hover:text-cfh-green-hover transition duration-200 text-base no-underline">Get Directions →</a>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <i className="fas fa-phone text-xl text-cfh-green mt-1 w-6 text-center"></i>
                                    <div>
                                        <h3 className="font-semibold text-white">Call or WhatsApp</h3>
                                        <p className="text-gray-300">0791 043 805 | 0720 950 828</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <i className="fas fa-envelope text-xl text-cfh-green mt-1 w-6 text-center"></i>
                                    <div>
                                        <h3 className="font-semibold text-white">Send an Email</h3>
                                        <a href="mailto:cfhmin@gmail.com" className="text-gray-300 hover:text-cfh-green no-underline">Connect@cfhchapel.com</a>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <i className="fas fa-clock text-xl text-cfh-green mt-1 w-6 text-center"></i>
                                    <div>
                                        <h3 className="font-semibold text-white">Worship Service</h3>
                                        <p className="text-gray-300">Sundays: 9:00 AM - 12:30 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2 space-y-10">
                            <div className="form-container rounded-2xl p-8 shadow-2xl">
                                <h2 className="text-3xl font-bold text-white mb-6 border-b border-cfh-green pb-3">General Inquiry</h2>
                                <form action="https://formspree.io/f/xvgerldg" method="POST" className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                                        <input type="text" name="name" required className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Your Email</label>
                                        <input type="email" name="email" required className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                                        <textarea name="message" rows="4" required className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold"></textarea>
                                    </div>
                                    <button type="submit" className="w-full px-8 py-3 bg-cfh-gold text-cfh-dark font-bold rounded-md shadow-xl hover:bg-cfh-gold-hover transition duration-300 transform hover:scale-105">
                                        <i className="fas fa-paper-plane mr-2"></i> Send Inquiry
                                    </button>
                                </form>
                            </div>

                            <div className="form-container rounded-2xl p-8 shadow-2xl border-l-4 border-cfh-green" style={{
                                background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.05) 0%, rgba(26, 32, 44, 0.95) 100%)'
                            }}>
                                <h2 className="text-3xl font-bold text-white mb-6 border-b border-cfh-gold pb-3">Prayer Request 🙏</h2>
                                <p className="text-gray-400 mb-6">Share your prayer need, and our team will intercede for you.</p>
                                <form action="https://formspree.io/f/xbjgeowz" method="POST" className="space-y-6">
                                    <div>
                                        <label htmlFor="prayer-name" className="block text-sm font-medium text-gray-300 mb-2">Your Name (Optional)</label>
                                        <input type="text" name="name" id="prayer-name" className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold sm:text-sm sm:leading-6" />
                                    </div>
                                    <div>
                                        <label htmlFor="prayer-request" className="block text-sm font-medium text-gray-300 mb-2">Your Prayer Request <span className="text-red-500">*</span></label>
                                        <textarea name="prayer-request" id="prayer-request" rows="5" required className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-cfh-gold sm:text-sm sm:leading-6"></textarea>
                                    </div>
                                    <button type="submit" className="w-full px-8 py-3 bg-cfh-green text-white font-bold rounded-md shadow-xl hover:bg-cfh-green-hover transition duration-300 transform hover:scale-105">
                                        <i className="fas fa-hand-holding-heart mr-2"></i> Submit Prayer Request
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mt-10">
                <div className="w-full h-[500px]">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.973322258814!2d36.9535043147539!3d-1.15104449915995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3f9828e83b4b%3A0xc6c7083040e0c6c7!2sRuiru!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </section>
        </main>
    );
};

export default Contact;
