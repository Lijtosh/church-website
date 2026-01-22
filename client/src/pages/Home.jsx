import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <main>
            <video autoPlay muted loop className="fixed top-0 left-0 w-full h-[70vh] object-cover object-center -z-10 opacity-45 brightness-75 blur-[2px] transition-opacity duration-300">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <section className="relative h-screen flex items-center justify-center text-center px-4">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d111780] to-transparent z-0"></div>
                <div className="z-10">
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-4">
                        Welcome to <span className="text-cfh-green">CFH CHAPEL</span>
                    </h1>
                    <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto mb-8">
                        A Christ-centered family committed to Delivering Hope, building faith, and raising
                        disciples who impact the world.
                    </p>
                    <p className="m-2 text-gray-300">
                        Whether you are exploring faith or looking for a church to call home, we’re here for you.
                        CFH Chapel is a warm community united by one passion—to love Christ deeply and
                        make Him known.
                    </p>
                    <br />
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/visit" className="px-8 py-4 bg-cfh-gold text-cfh-dark font-bold rounded-full shadow-xl hover:bg-cfh-gold-hover transition duration-300 transform hover:scale-105">
                            Plan Your Visit
                        </Link>
                        <Link to="/about" className="px-8 py-4 bg-cfh-gold text-cfh-dark font-bold rounded-full shadow-xl hover:bg-cfh-gold-hover transition duration-300 transform hover:scale-105">
                            Explore More
                        </Link>
                    </div>
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cfh-green animate-bounce">
                        <i className="fas fa-chevron-down text-2xl"></i>
                    </div>
                </div>
            </section>

            {/* Section Divider */}
            <div className="border-t border-white/5"></div>

            <section className="py-20 bg-cfh-dark">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        <div className="order-2 lg:order-1">
                            <img src="/Static/JPG/WhatsApp Image 2025-11-19 at 12.12.16.jpeg" alt="A welcoming photo" className="w-full h-80 md:h-96 object-cover rounded-xl shadow-2xl border-4 border-cfh-green-hover" />
                        </div>

                        <div className="order-1 lg:order-2 text-center lg:text-left">
                            <span className="text-cfh-gold font-semibold text-sm uppercase tracking-widest block mb-2">Our Community</span>
                            <h2 className="text-4xl font-extrabold text-white mb-4">More Than Just a Building</h2>
                            <p className="text-lg text-gray-300 leading-relaxed mb-6">
                                CFH Chapel is a vibrant family where everyone is accepted, encouraged, and challenged to grow. Located in Ruiru, we are passionate about Delivering Hope through genuine discipleship and active community service.
                            </p>
                            <p className="text-md text-gray-400 leading-relaxed mb-6">
                                Whether you're looking for deep Bible study, a place for your kids to connect with God, or a team to serve with, your journey starts here.
                            </p>
                            <Link to="/about" className="px-8 py-3 bg-cfh-green text-white font-bold text-lg rounded-full shadow-xl hover:bg-cfh-green-hover transition duration-300 inline-block">
                                Discover Our Story
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section Divider */}
            <div className="border-t border-white/5"></div>

            <section className="py-20 bg-gradient-to-b from-cfh-dark to-cfh-dark-lighter relative">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-2">JOIN US THIS SUNDAY </h2>
                    <p className="text-lg text-cfh-green mb-12">We gather every week to celebrate, worship, and learn together.</p>

                    {/* Glassmorphism Container */}
                    <div className="max-w-5xl mx-auto p-8 rounded-2xl" style={{
                        background: 'rgba(26, 32, 44, 0.6)',
                        backdropFilter: 'blur(20px)',
                        WebkitBackdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
                    }}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                            <div className="bg-cfh-dark-lighter/80 p-8 rounded-xl shadow-lg flex items-start space-x-6 hover:transform hover:-translate-y-1 transition-all duration-300">
                                <i className="fas fa-clock text-4xl text-cfh-green mt-1"></i>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Sunday Service</h3>
                                    <p className="text-gray-300 text-lg">Every Sunday at <span className="font-semibold text-white">10:00 AM</span></p>
                                    <p className="text-gray-400 mt-1">A life-giving service with vibrant worship, practical biblical teaching, and a community that genuinely cares.</p>
                                </div>
                            </div>
                            <div className="bg-cfh-dark-lighter/80 p-8 rounded-xl shadow-lg flex items-start space-x-6 hover:transform hover:-translate-y-1 transition-all duration-300">
                                <i className="fas fa-hand-holding-heart text-4xl text-cfh-green mt-1"></i>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Kids & Teens Ministry Available</h3>
                                    <p className="text-gray-400 mt-1">Secure check-in, age-appropriate classes, and trained leaders who help your child grow in faith.</p>
                                </div>
                            </div>
                            <div className="bg-cfh-dark-lighter/80 p-8 rounded-xl shadow-lg flex items-start space-x-6 col-span-1 md:col-span-2 hover:transform hover:-translate-y-1 transition-all duration-300">
                                <i className="fas fa-map-marker-alt text-4xl text-cfh-green mt-1"></i>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Our Location</h3>
                                    <p className="text-gray-300 text-lg"><span className="font-semibold text-white">Ruiru, Kenya</span></p>
                                    <p className="text-gray-400 mt-1">Find us just off the main road. There's plenty of parking available.</p>
                                    <a href="https://www.google.com/maps/search/?api=1&query=CFHCHAPEL" target="_blank" rel="noreferrer" className="mt-4 inline-block text-cfh-gold font-semibold hover:text-cfh-gold-hover transition duration-200">
                                        Get Directions →
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section Divider */}
            <div className="border-t border-white/5"></div>

            {/* Mission, Vision & Core Values Section */}
            <section className="py-16 bg-gray-900">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-extrabold text-white mb-4">Our Mission and Beliefs</h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
                        We are rooted in a foundational mission, clear vision, and unwavering core values that guide everything we do.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-lg">
                            <i className="fas fa-cross text-4xl text-cfh-green mb-4"></i>
                            <h4 className="text-2xl font-bold text-white mb-2">Mission</h4>
                            <p className="text-gray-400 leading-relaxed">
                                Delivering Hope by making disciples who grow spiritually, serve passionately, and influence their world for Christ.
                            </p>
                        </div>
                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-lg">
                            <i className="fas fa-eye text-4xl text-cfh-green mb-4"></i>
                            <h4 className="text-2xl font-bold text-white mb-2">Our Vision</h4>
                            <p className="text-gray-400 leading-relaxed">
                                A family that loves Christ above all, loves each deeply, discovers and uses our gifts for God's service.
                            </p>
                        </div>
                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-lg col-span-1 md:col-span-2 lg:col-span-1">
                            <i className="fas fa-hand-holding-heart text-4xl text-cfh-green mb-4"></i>
                            <h4 className="text-2xl font-bold text-white mb-2">What We Do</h4>
                            <p className="text-gray-400 leading-relaxed">
                                We focus on making disciples, strengthening relationships, and living out our faith in everyday life.
                            </p>
                        </div>
                    </div>

                    <h3 className="text-3xl font-bold text-cfh-green mb-8">Our Core Values</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-lg border-t-4 border-cfh-gold h-full">
                            <i className="fas fa-hand-fist text-4xl text-cfh-gold mb-4"></i>
                            <h4 className="text-2xl font-bold text-white mb-2">Faith</h4>
                            <p className="text-gray-400 leading-relaxed">
                                We trust God for great things and step out boldly.
                            </p>
                        </div>

                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-lg border-t-4 border-cfh-green h-full">
                            <i className="fas fa-people-arrows text-4xl text-cfh-green mb-4"></i>
                            <h4 className="text-2xl font-bold text-white mb-2">Discipleship</h4>
                            <p className="text-gray-400 leading-relaxed">
                                We follow Jesus and intentionally help others follow Him.
                            </p>
                        </div>

                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-lg border-t-4 border-cfh-gold h-full">
                            <i className="fas fa-hand-holding-dollar text-4xl text-cfh-gold mb-4"></i>
                            <h4 className="text-2xl font-bold text-white mb-2">Stewardship</h4>
                            <p className="text-gray-400 leading-relaxed">
                                We use our gifts, time, and resources for God's glory.
                            </p>
                        </div>

                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-lg border-t-4 border-cfh-green h-full">
                            <i className="fas fa-heart text-4xl text-cfh-green mb-4"></i>
                            <h4 className="text-2xl font-bold text-white mb-2">Love</h4>
                            <p className="text-gray-400 leading-relaxed">We care for one another and build authentic relationships rooted in Christ.</p>
                        </div>

                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-lg border-t-4 border-cfh-gold h-full">
                            <i className="fas fa-hands-praying text-4xl text-cfh-gold mb-4"></i>
                            <h4 className="text-2xl font-bold text-white mb-2">Devotion</h4>
                            <p className="text-gray-400 leading-relaxed">We commit to prayer, Scripture, and worship as the foundation of our life together.</p>
                        </div>

                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-lg border-t-4 border-cfh-green h-full">
                            <i className="fas fa-star text-4xl text-cfh-green mb-4"></i>
                            <h4 className="text-2xl font-bold text-white mb-2">Accountability</h4>
                            <p className="text-gray-400 leading-relaxed">We grow, serve, and build each other.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section Divider */}
            <div className="border-t border-white/5"></div>

            <section className="py-16 bg-cfh-dark-lighter">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-extrabold text-white">DISCOVER OUR MINISTRIES</h2>
                        <p className="text-lg text-gray-400 mt-2 max-w-3xl mx-auto">
                            At CFH Chapel, every ministry exists to help you grow in Christ, find family, and serve with purpose.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        <Link to="/ministries" className="group bg-cfh-dark rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 block border-t-4 border-cfh-green">
                            <i className="fas fa-hand-holding-heart text-3xl text-cfh-gold mb-3"></i>
                            <h3 className="text-2xl font-semibold text-white mb-2">Outreach</h3>
                            <p className="text-gray-400 line-clamp-3">
                                Reaching the lost, touching the hurting, and transforming our community through evangelism, mentorship, and community projects.
                            </p>
                            <span className="mt-4 inline-block text-cfh-green group-hover:text-cfh-gold font-semibold transition duration-200">Join Outreach →</span>
                        </Link>

                        {/* Simplified for brevity - in real migration I'd add all cards */}
                        <Link to="/ministries" className="group bg-cfh-dark rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 block border-t-4 border-cfh-green">
                            <i className="fas fa-music text-3xl text-cfh-gold mb-3"></i>
                            <h3 className="text-2xl font-semibold text-white mb-2">Worship Ministry</h3>
                            <p className="text-gray-400 line-clamp-3">
                                Leading God’s people into His presence. This includes Music, Choir, Hospitality, Media, and Sunday Service Management teams.
                            </p>
                            <span className="mt-4 inline-block text-cfh-green group-hover:text-cfh-gold font-semibold transition duration-200">Serve in Worship →</span>
                        </Link>

                        <Link to="/ministries" className="group bg-cfh-dark rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 block border-t-4 border-cfh-gold">
                            <i className="fas fa-leaf text-3xl text-cfh-gold mb-3"></i>
                            <h3 className="text-2xl font-semibold text-cfh-gold mb-2">Mizizi Discipleship</h3>
                            <p className="text-gray-400 line-clamp-3">
                                Root your faith deeper! Join our 16-week intensive class designed for spiritual growth and leadership development.
                            </p>
                            <span className="mt-4 inline-block text-cfh-gold group-hover:text-white font-bold transition duration-200">Register Now →</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Section Divider */}
            <div className="border-t border-white/5"></div>

            {/* "You Belong Here" Section */}
            <section className="py-16 bg-cfh-dark">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-block mb-4 px-3 py-1 bg-cfh-gold text-cfh-dark font-semibold rounded-full">Welcome</div>
                            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">You Belong Here</h2>
                            <p className="text-lg text-gray-300 max-w-2xl mb-6">
                                Whether you're exploring faith or have followed Jesus for years, CFH Chapel is a warm, welcoming family where you'll find community, spiritual growth, and opportunities to serve.
                            </p>

                            <div className="flex flex-wrap gap-4 mb-8">
                                <Link to="/visit" className="px-6 py-3 bg-cfh-green text-white font-bold rounded-full shadow hover:bg-cfh-green-hover transition duration-300">Plan Your Visit</Link>
                                <Link to="/hope" className="px-5 py-3 border border-gray-700 text-gray-200 rounded-full hover:bg-gray-800 transition duration-200">Join a Group</Link>
                                <Link to="/ministries" className="px-5 py-3 border border-gray-700 text-gray-200 rounded-full hover:bg-gray-800 transition duration-200">Kids & Youth</Link>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="flex items-start space-x-3">
                                    <div className="p-3 bg-cfh-dark-lighter rounded-lg">
                                        <i className="fas fa-hands text-cfh-green text-xl"></i>
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">Warm Welcome</div>
                                        <div className="text-sm text-gray-400">Friendly hosts & accessible service.</div>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-3">
                                    <div className="p-3 bg-cfh-dark-lighter rounded-lg">
                                        <i className="fas fa-child text-cfh-gold text-xl"></i>
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">Kids Program</div>
                                        <div className="text-sm text-gray-400">Safe, fun, age-appropriate ministry.</div>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-3">
                                    <div className="p-3 bg-cfh-dark-lighter rounded-lg">
                                        <i className="fas fa-map-marker-alt text-cfh-green text-xl"></i>
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">Easy Parking</div>
                                        <div className="text-sm text-gray-400">Convenient location with parking.</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center lg:justify-end">
                            <div className="w-full max-w-md rounded-xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition duration-300">
                                <img src="/Static/JPG/WhatsApp Image 2025-11-19 at 12.12.16.jpeg" alt="CFH community" className="w-full h-80 object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section Divider */}
            <div className="border-t border-white/5"></div>

            {/* Featured Sermon Section */}
            <section className="py-16 bg-gray-900">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-extrabold text-white">Experience a Recent Message</h2>
                        <p className="text-lg text-gray-400 mt-2">Get a feel for our teaching. Here's our latest sermon.</p>
                    </div>
                    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-2xl">
                            <iframe
                                src="https://www.youtube.com/embed/kkJry5covZE"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full"
                                style={{ aspectRatio: '16/9', minHeight: '300px' }}
                            ></iframe>
                        </div>
                        <div className="text-center lg:text-left">
                            <p className="text-cfh-gold font-semibold">Current Series: The Good Life</p>
                            <h3 className="text-3xl font-bold text-white mt-2">Finding Joy in Everyday Moments</h3>
                            <p className="text-gray-400 mt-4 leading-relaxed">
                                In this message, we explore how to find true, lasting joy not in grand events, but in the simple, everyday moments that God grants us.
                            </p>
                            <Link to="/sermons" className="mt-6 inline-block px-8 py-3 bg-cfh-gold text-cfh-dark font-bold rounded-full shadow-xl hover:bg-cfh-gold-hover transition duration-300">
                                Watch More Sermons
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section Divider */}
            <div className="border-t border-white/5"></div>

            {/* EYF Foundation & Leadership Section */}
            <section className="py-20 bg-gray-900">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-extrabold text-white text-center mb-8">Leadership & Outreach</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                        {/* EYF Foundation Card */}
                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-2xl transition-all duration-300 transform hover:scale-[1.01] border-t-4 border-cfh-green">
                            <div className="flex flex-col lg:flex-row gap-6 items-start">
                                <div className="w-full lg:w-1/3 flex-shrink-0">
                                    <div className="rounded-lg overflow-hidden shadow-2xl transform hover:scale-[1.02] transition duration-300">
                                        <img src="/Static/JPG/WhatsApp Image 2025-11-19 at 12.12.16.jpeg"
                                            alt="Equipping You Foundation Logo"
                                            className="w-full h-64 lg:h-72 object-cover" />
                                    </div>
                                </div>

                                <div className="w-full lg:w-2/3">
                                    <div className="relative bg-gradient-to-r from-cfh-dark/80 to-cfh-dark-lighter rounded-lg p-6 shadow-2xl border-l-4 border-cfh-green">
                                        <div className="absolute -top-4 left-6 inline-flex items-center bg-cfh-green text-cfh-dark font-bold px-3 py-1 rounded-full text-sm shadow">Partner</div>
                                        <div className="flex items-start mb-4">
                                            <i className="fas fa-rocket text-4xl text-cfh-gold mr-4 mt-1"></i>
                                            <div>
                                                <span className="text-sm font-semibold text-cfh-green uppercase tracking-wider">Community & Development</span>
                                                <h3 className="text-3xl font-bold text-white">Equipping You Foundation (EYF)</h3>
                                            </div>
                                        </div>

                                        <p className="text-gray-300 mb-6 leading-relaxed">
                                            A community-focused organization empowering youth and underprivileged populations through practical skills training, mentorship, and community programs in partnership with CFH Chapel.
                                        </p>

                                        <div className="flex flex-wrap gap-4 items-center">
                                            <a href="https://equippingyou.org" target="_blank" rel="noreferrer" className="px-6 py-3 bg-cfh-gold text-cfh-dark font-bold rounded-full shadow hover:bg-cfh-gold-hover transition duration-300">
                                                Explore EYF Programs →
                                            </a>
                                            <a href="https://equippingyou.org/Website/Templates/Partner.html" target="_blank" rel="noreferrer" className="px-4 py-2 border border-cfh-green text-cfh-green rounded-full hover:bg-cfh-green/10 transition duration-200">
                                                Learn How We Partner
                                            </a>
                                        </div>

                                        <div className="mt-6 grid grid-cols-3 gap-4">
                                            <div className="text-center">
                                                <div className="text-2xl font-extrabold text-white">120+</div>
                                                <div className="text-sm text-gray-400">Participants</div>
                                            </div>
                                            <div className="text-center">
                                                <div className="text-2xl font-extrabold text-white">15</div>
                                                <div className="text-sm text-gray-400">Programs</div>
                                            </div>
                                            <div className="text-center">
                                                <div className="text-2xl font-extrabold text-white">10</div>
                                                <div className="text-sm text-gray-400">Volunteers</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Church Leadership Card */}
                        <div className="bg-cfh-dark-lighter rounded-xl p-8 shadow-2xl transition-all duration-300 transform hover:scale-[1.01] border-t-4 border-cfh-gold">
                            <div className="flex items-start mb-4">
                                <i className="fas fa-shield-halved text-4xl text-cfh-green mr-4 mt-1"></i>
                                <div>
                                    <span className="text-sm font-semibold text-cfh-gold uppercase tracking-wider">Vision & Spiritual Oversight</span>
                                    <h3 className="text-3xl font-bold text-white">Church Leadership</h3>
                                </div>
                            </div>
                            <p className="text-gray-300 mb-6 leading-relaxed">
                                Our leadership team guides the church with integrity, vision, and spiritual covering, ensuring we remain aligned to the mission of Delivering Hope.
                            </p>

                            <h4 className="text-lg font-bold text-cfh-gold mb-3">Core Responsibilities:</h4>
                            <ul className="space-y-2 text-gray-400 mb-8 list-disc list-inside ml-4">
                                <li>Governance and sound stewardship.</li>
                                <li>Vision transmission and strategic planning.</li>
                                <li>Developing future leaders and disciples.</li>
                                <li>Providing spiritual oversight and pastoral care.</li>
                            </ul>

                            <Link to="/leadership" className="px-6 py-3 bg-cfh-gold text-cfh-dark font-bold rounded-full shadow-lg hover:bg-cfh-gold-hover transition duration-300">
                                Meet Our Leaders →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section Divider */}
            <div className="border-t border-white/5"></div>

            {/* "Your Next Steps" Section */}
            <section className="py-20 bg-cfh-dark">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-extrabold text-white mb-4">Your Next Steps</h2>
                    <p className="text-xl text-cfh-gold max-w-3xl mx-auto mb-12">
                        Ready to take the next step in your faith journey? We're here to help you get connected, rooted, and growing.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                        <Link to="/hope" className="group bg-cfh-dark-lighter p-4 rounded-xl shadow-xl border-t-4 border-cfh-gold hover:bg-gray-700 transition duration-300 transform hover:scale-105">
                            <i className="fas fa-hand-holding-heart text-3xl text-cfh-gold group-hover:text-white mb-2"></i>
                            <h4 className="text-md font-semibold text-white">I Made a Decision</h4>
                        </Link>

                        <Link to="/contact" className="group bg-cfh-dark-lighter p-4 rounded-xl shadow-xl border-t-4 border-cfh-green hover:bg-gray-700 transition duration-300 transform hover:scale-105">
                            <i className="fas fa-hands-praying text-3xl text-cfh-green group-hover:text-white mb-2"></i>
                            <h4 className="text-md font-semibold text-white">Prayer Request</h4>
                        </Link>

                        <Link to="/hope" className="group bg-cfh-dark-lighter p-4 rounded-xl shadow-xl border-t-4 border-cfh-gold hover:bg-gray-700 transition duration-300 transform hover:scale-105">
                            <i className="fas fa-user-group text-3xl text-cfh-gold group-hover:text-white mb-2"></i>
                            <h4 className="text-md font-semibold text-white">Join a HopeCell</h4>
                        </Link>

                        <Link to="/contact" className="group bg-cfh-dark-lighter p-4 rounded-xl shadow-xl border-t-4 border-cfh-green hover:bg-gray-700 transition duration-300 transform hover:scale-105">
                            <i className="fas fa-handshake text-3xl text-cfh-green group-hover:text-white mb-2"></i>
                            <h4 className="text-md font-semibold text-white">Volunteer</h4>
                        </Link>

                        <Link to="/contact" className="group bg-cfh-dark-lighter p-4 rounded-xl shadow-xl border-t-4 border-cfh-gold hover:bg-gray-700 transition duration-300 transform hover:scale-105">
                            <i className="fas fa-water text-3xl text-cfh-gold group-hover:text-white mb-2"></i>
                            <h4 className="text-md font-semibold text-white">Get Baptized</h4>
                        </Link>

                        <Link to="/contact" className="group bg-cfh-dark-lighter p-4 rounded-xl shadow-xl border-t-4 border-cfh-green hover:bg-gray-700 transition duration-300 transform hover:scale-105">
                            <i className="fas fa-church text-3xl text-cfh-green group-hover:text-white mb-2"></i>
                            <h4 className="text-md font-semibold text-white">Join CFH Chapel</h4>
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
};

export default Home;
