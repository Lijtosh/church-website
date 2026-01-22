import React from 'react';
import { Link } from 'react-router-dom';

const Visit = () => {
    return (
        <main>
            <figure className="hero-section">
                <video autoPlay muted loop className="bg-video">
                    <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
                </video>
                <div className="container mx-auto hero-text relative px-4">
                    <i className="fas fa-hands-praying text-cfh-gold text-6xl mb-4"></i>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-4 text-uppercase text-white">Welcome Home.</h1>
                    <p className="text-xl md:text-2xl mb-4 font-light text-gray-200 mx-auto max-w-3xl">
                        Visiting a church for the first time doesn’t need to be overwhelming. We’re excited to
                        host you and help you feel right at home.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center gap-3 pt-3">
                        <a href="#location" className="px-8 py-3 bg-cfh-green text-white rounded-full font-bold shadow-lg hover:bg-cfh-green-hover transition no-underline flex items-center justify-center">
                            <i className="fas fa-calendar-check mr-2"></i> Plan My First Visit
                        </a>
                        <Link to="/about" className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold hover:bg-white/20 transition no-underline flex items-center justify-center">
                            About Us
                        </Link>
                        <a href="#faq" className="px-8 py-3 border border-white text-white rounded-full font-bold hover:bg-white hover:text-cfh-dark transition no-underline flex items-center justify-center">
                            Read FAQs
                        </a>
                    </div>
                </div>
            </figure>

            <section id="services" className="container mx-auto text-center py-20 px-4">
                <h2 className="text-4xl font-bold mb-10 text-white">Our Gathering Times</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-4 max-w-5xl mx-auto">
                    <div className="h-full">
                        <div className="card h-100 shadow-lg border-0 bg-white rounded-xl overflow-hidden">
                            <img src="/Static/JPG/sunday-worship-event-design-template-04e2c915e826320899d431fbe54f2f65_screen.jpg" alt="Sunday Worship" className="w-full h-64 object-cover" />
                            <div className="p-8 text-cfh-dark">
                                <h3 className="card-title font-extrabold text-2xl mb-2 flex items-center justify-center"><i className="fas fa-sun text-cfh-green mr-2"></i>Sunday Worship</h3>
                                <p className="text-cfh-green font-bold text-xl mb-2">Main Worship Experience</p>
                                <p className="text-gray-500 text-lg">10:30 AM</p>
                                <p className="text-gray-400 text-sm mb-0">Kids Connect Available.</p>
                            </div>
                        </div>
                    </div>
                    <div className="h-full">
                        <div className="card h-100 shadow-lg border-0 bg-white rounded-xl overflow-hidden">
                            <img src="/Static/JPG/Prayer+Meeting+(IG).webp" alt="Prayer Meeting" className="w-full h-64 object-cover" />
                            <div className="p-8 text-cfh-dark">
                                <h3 className="card-title font-extrabold text-2xl mb-2 flex items-center justify-center"><i className="fas fa-cross text-cfh-green mr-2"></i>Wednesday & Friday</h3>
                                <p className="text-cfh-green font-bold text-lg mb-1">Wednesday Prayers | 7:00 PM</p>
                                <p className="text-cfh-green font-bold text-lg">Friday Hope Cells | 7:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 p-8 bg-gray-800 border-l-8 border-cfh-green rounded shadow-lg mx-auto max-w-2xl text-left flex items-start">
                    <i className="fas fa-tshirt text-3xl text-cfh-green mr-4 mt-1"></i>
                    <div>
                        <p className="text-xl font-bold mb-2 text-white">What Should I Wear?</p>
                        <p className="mb-0 text-lg text-gray-400">Decent and Comfortable! We encourage you to wear what makes you feel best. Come as you are.</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-cfh-dark">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-white">Your First Sunday: Step-by-Step</h2>
                    <div className="flex justify-center">
                        <div className="w-full lg:w-10/12 xl:w-8/12">
                            <ul className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl divide-y divide-gray-700">
                                <li className="p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start text-center md:text-left">
                                    <div className="expect-icon mb-4 md:mb-0"><i className="fas fa-map-pin"></i></div>
                                    <div>
                                        <h4 className="font-bold text-cfh-green text-xl mb-1">Arrive & Be Welcomed</h4>
                                        <p className="mb-0 text-gray-400">Our hospitality team will greet you, help you find a seat, and answer any questions.</p>
                                    </div>
                                </li>
                                <li className="p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start text-center md:text-left bg-gray-800">
                                    <div className="expect-icon mb-4 md:mb-0"><i className="fas fa-child"></i></div>
                                    <div>
                                        <h4 className="font-bold text-cfh-green text-xl mb-1">CFH Kids Connect</h4>
                                        <p className="mb-0 text-gray-400">If you have children (Ages 6 months-17yrs), parents can safely check in children at Kids Connect. We take security seriously.</p>
                                    </div>
                                </li>
                                <li className="p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start text-center md:text-left bg-gray-800">
                                    <div className="expect-icon mb-4 md:mb-0"><i className="fas fa-bible"></i></div>
                                    <div>
                                        <h4 className="font-bold text-cfh-green text-xl mb-1">Worship & Teaching</h4>
                                        <p className="mb-0 text-gray-400">A blend of heartfelt worship and a Bible-based message that speaks to everyday life.</p>
                                    </div>
                                </li>
                                <li className="p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start text-center md:text-left bg-gray-800">
                                    <div className="expect-icon mb-4 md:mb-0"><i className="fas fa-gift"></i></div>
                                    <div>
                                        <h4 className="font-bold text-cfh-green text-xl mb-1">Meet & Connect with Pastors</h4>
                                        <p className="mb-0 text-gray-400">We’d love to meet you at the Welcome Desk after the service.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section id="location" className="py-20 bg-gray-100">
                <div className="container mx-auto text-center px-4">
                    <h2 className="text-4xl font-bold mb-4 text-cfh-dark">Where to Find Us</h2>
                    <p className="text-xl mb-10 text-gray-500 mx-auto max-w-3xl">
                        We are located in Ruiru, Kenya. Note: We offer ample, secure parking for all guests.
                    </p>
                    <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white max-w-5xl mx-auto h-[450px]">
                        <iframe src="https://maps.google.com/maps?q=Your+Address+or+Place&output=embed" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"></iframe>
                    </div>
                    <a href="https://maps.google.com/maps?q=CFHCHAPEL" target="_blank" rel="noreferrer" className="mt-8 inline-block px-10 py-4 bg-cfh-green text-white rounded-full font-bold shadow-lg hover:bg-cfh-green-hover transition no-underline items-center">
                        <i className="fas fa-directions mr-2"></i> Get Directions on Google Maps
                    </a>
                </div>
            </section>

            <section id="faq" className="py-20 bg-gray-900">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-white">Frequently Asked Questions</h2>
                    <div className="max-w-3xl mx-auto space-y-4">
                        <details className="bg-gray-800 rounded-lg group">
                            <summary className="cursor-pointer p-6 font-bold text-white flex items-center justify-between">
                                <span className="flex items-center"><span className="faq-icon"><i className="fas fa-car"></i></span> Is there parking available?</span>
                                <span className="transition group-open:rotate-180"><i className="fas fa-chevron-down"></i></span>
                            </summary>
                            <div className="px-6 pb-6 text-gray-400 pl-[4.5rem]">
                                Yes — free, secure parking is provided on the church grounds.
                            </div>
                        </details>

                        <details className="bg-gray-800 rounded-lg group">
                            <summary className="cursor-pointer p-6 font-bold text-white flex items-center justify-between">
                                <span className="flex items-center"><span className="faq-icon"><i className="fas fa-clock"></i></span> How long is the Sunday service?</span>
                                <span className="transition group-open:rotate-180"><i className="fas fa-chevron-down"></i></span>
                            </summary>
                            <div className="px-6 pb-6 text-gray-400 pl-[4.5rem]">
                                Our services typically run for approximately 120 minutes.
                            </div>
                        </details>

                        <details className="bg-gray-800 rounded-lg group">
                            <summary className="cursor-pointer p-6 font-bold text-white flex items-center justify-between">
                                <span className="flex items-center"><span className="faq-icon"><i className="fas fa-hand-holding-dollar"></i></span> Do I have to give money?</span>
                                <span className="transition group-open:rotate-180"><i className="fas fa-chevron-down"></i></span>
                            </summary>
                            <div className="px-6 pb-6 text-gray-400 pl-[4.5rem]">
                                No. Giving is voluntary for those who call CFH Chapel their home. As a guest, please do not feel obligated.
                            </div>
                        </details>
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-xl mb-4 text-gray-300">Still have a question? Contact us directly!</p>
                        <Link to="/contact" className="px-8 py-3 bg-cfh-gold text-cfh-dark rounded-full font-bold shadow-lg hover:bg-cfh-gold-hover transition no-underline inline-block">
                            Send Us a Message
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Visit;
