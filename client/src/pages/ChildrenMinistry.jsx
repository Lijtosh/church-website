import React from 'react';

const ChildrenMinistry = () => {
    return (
        <React.Fragment>
            <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-white/10" id="mainNav">
                {/* Navbar is handled by the main Layout/Navbar component usually, but this page had its own specific style override in the original. 
                    However, for consistency in React, we likely want to reuse the global Navbar. 
                    The original had a specific 'transparent then solid' behavior. 
                    For now, we'll assume the global Navbar handles it or we'll wrap with a layout. 
                    Since we are inside routes, the global Navbar is already present. 
                    We might need to hide the global navbar if this page requires a distinct one, but usually it's better to keep it consistent.
                    The design in the original was somewhat distinct (Mizizi Theme).
                    We'll stick to the content here.
                */}
            </nav>

            <header className="kids-hero text-center relative">
                <video autoPlay muted loop playsInline className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover transform -translate-x-1/2 -translate-y-1/2 z-0 brightness-50">
                    <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
                </video>
                <div className="container mx-auto px-4 pt-20 relative z-10 text-white">
                    <div className="mb-6 inline-block p-4 rounded-full bg-black/75 shadow-lg">
                        <i className="fas fa-child text-5xl text-cfh-gold"></i>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black mb-6 uppercase tracking-tight">CFH Kids Chapel</h1>
                    <p className="text-xl md:text-2xl mb-8 mx-auto font-light max-w-4xl leading-relaxed text-gray-200">
                        The Best Hour of Your Child's Week! We provide a secure, fun, and dynamic environment where kids encounter Jesus on their level.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center gap-4 mt-12">
                        <a href="#child-registration" className="px-8 py-4 bg-cfh-green text-white font-bold rounded-full shadow-lg hover:bg-cfh-green-hover transition-transform transform hover:-translate-y-1 no-underline">
                            Register Your Child
                        </a>
                        <a href="#volunteer-form" className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-black transition-transform transform hover:-translate-y-1 no-underline">
                            Join the Kids Team
                        </a>
                    </div>
                </div>
            </header>

            <main>
                <section id="programs" className="py-20 bg-gray-100">
                    <div className="container mx-auto px-4">
                        <h2 className="text-center text-5xl font-extrabold mb-16 text-gray-900">Age-Specific Learning Zones</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

                            <div className="program-card h-full p-8 flex flex-col items-center">
                                <i className="fas fa-baby text-cfh-green text-6xl mb-6"></i>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Tiny Explorers</h3>
                                <p className="text-cfh-green font-bold mb-4">Ages 3 - 5</p>
                                <p className="text-gray-600">Focus on God is Love through simple stories, songs, and guided play.</p>
                            </div>

                            <div className="program-card h-full p-8 flex flex-col items-center">
                                <i className="fas fa-puzzle-piece text-cfh-green text-6xl mb-6"></i>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Discovery Zone</h3>
                                <p className="text-cfh-green font-bold mb-4">Ages 6 - 8</p>
                                <p className="text-gray-600">Interactive lessons teaching core Bible truths and Christian principles.</p>
                            </div>

                            <div className="program-card h-full p-8 flex flex-col items-center">
                                <i className="fas fa-school text-cfh-green text-6xl mb-6"></i>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Junior Disciples</h3>
                                <p className="text-cfh-green font-bold mb-4">Ages 9 - 12</p>
                                <p className="text-gray-600">Deeper studies and leadership training focused on living out faith.</p>
                            </div>

                        </div>
                    </div>
                </section>

                <section id="safety" className="py-20 bg-cfh-dark-lighter text-white">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            <div className="flex-1">
                                <h2 className="text-4xl font-extrabold mb-8">Security and Trust</h2>
                                <ul className="space-y-6">
                                    <li className="flex items-center text-xl">
                                        <i className="fas fa-check-circle text-cfh-gold mr-4 text-2xl"></i>
                                        Secure Check-In/Out system
                                    </li>
                                    <li className="flex items-center text-xl">
                                        <i className="fas fa-check-circle text-cfh-gold mr-4 text-2xl"></i>
                                        Screened and Trained Volunteers
                                    </li>
                                    <li className="flex items-center text-xl">
                                        <i className="fas fa-check-circle text-cfh-gold mr-4 text-2xl"></i>
                                        Clear Health and Hygiene Protocols
                                    </li>
                                </ul>
                            </div>
                            <div className="flex-1 text-center">
                                <i className="fas fa-shield-halved text-9xl text-cfh-gold opacity-75"></i>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="child-registration" className="py-20 bg-cfh-dark">
                    <div className="container mx-auto px-4">
                        <div className="flex justify-center">
                            <div className="w-full max-w-4xl p-8 md:p-12 rounded-3xl shadow-2xl dark-form-card">
                                <div className="text-center mb-12">
                                    <i className="fas fa-id-card-clip text-5xl text-cfh-green mb-6"></i>
                                    <h2 className="text-4xl font-extrabold text-white mb-4">Sunday School Registration</h2>
                                    <p className="text-cfh-gold text-lg">Register before you arrive for a faster check-in!</p>
                                </div>
                                <form action="https://formspree.io/f/myzrjovb" method="POST" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="col-span-1 md:col-span-2 md:w-3/4">
                                        <label className="block text-white mb-2 font-semibold">Child's Full Name</label>
                                        <input type="text" name="childName" className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition" required />
                                    </div>
                                    <div className="col-span-1 md:col-span-2 md:w-1/4">
                                        <label className="block text-white mb-2 font-semibold">Age</label>
                                        <input type="number" name="age" className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition" required />
                                    </div>
                                    <div className="col-span-1">
                                        <label className="block text-white mb-2 font-semibold">Parent Name</label>
                                        <input type="text" name="parentName" className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition" required />
                                    </div>
                                    <div className="col-span-1">
                                        <label className="block text-white mb-2 font-semibold">Contact Number</label>
                                        <input type="text" name="contact" className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-cfh-green focus:ring-1 focus:ring-cfh-green outline-none transition" required />
                                    </div>
                                    <div className="col-span-1 md:col-span-2 mt-6">
                                        <button type="submit" className="w-full py-4 bg-cfh-green text-white font-bold uppercase rounded-full shadow-lg hover:bg-cfh-green-hover transition-transform transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg">
                                            <i className="fas fa-check-circle"></i> Complete Registration
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </React.Fragment>
    );
};

export default ChildrenMinistry;
