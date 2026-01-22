import React from 'react';

const Leadership = () => {
    return (
        <React.Fragment>
            <div className="bg-video-wrapper">
                <video autoPlay muted loop className="w-full h-full object-cover filter brightness-[0.5] blur-[1px]">
                    <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
                </video>
            </div>
            <div className="content-overlay"></div>

            <main className="relative z-10">
                <section className="py-32 bg-content-dark text-center shadow-inner">
                    <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
                        <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4 drop-shadow-lg uppercase tracking-tight">
                            CHURCH <span className="text-cfh-green">LEADERSHIP</span>
                        </h1>
                        <p className="text-xl text-cfh-gold max-w-3xl mx-auto drop-shadow-md">
                            Guided by spiritual vision, integrity, and a deep commitment to pastoral care and discipleship.
                        </p>
                    </div>
                </section>

                <section className="py-20 bg-gray-900/90">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl font-extrabold text-center text-cfh-gold mb-12 uppercase tracking-wide">Meet Our Lead Pastor</h2>
                        <div className="max-w-4xl mx-auto bg-cfh-dark rounded-xl shadow-2xl p-8 lg:p-12 flex flex-col lg:flex-row gap-8 items-center card-accent leader-card">
                            <div className="flex-shrink-0 w-36 h-36 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-cfh-green-hover shadow-lg">
                                <img src="/Static/JPG/livingstone.png" alt="Pastor Livingstone Mung’athia" className="w-full h-full object-cover" />
                            </div>
                            <div className="lg:text-left text-center">
                                <h3 className="text-3xl font-bold text-white mb-1">Pastor Livingstone Mung’athia</h3>
                                <p className="text-xl font-semibold text-cfh-green mb-4">Lead Pastor, CFH Chapel</p>
                                <p className="text-gray-300 leading-relaxed mb-4">Pastor Livingstone is passionate about discipleship, pastoral care, and raising leaders who influence their world for Christ. He serves with humility, warmth, and a deep love for God’s people.</p>
                                <blockquote className="border-l-4 border-cfh-gold pl-4 italic text-gray-400">
                                    <i className="fas fa-graduation-cap mr-2"></i>"He holds an M.A. in Practical Theology and is committed to holistic ministry that impacts both the spirit and the body."
                                </blockquote>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-20 bg-cfh-dark-lighter/90">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-4xl font-extrabold text-center text-white mb-16 uppercase tracking-wide">Pastoral Team & Ministry Leaders</h2>
                        <div className="max-w-5xl mx-auto space-y-8">

                            <div className="bg-cfh-dark rounded-xl shadow-2xl p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-center card-accent leader-card">
                                <div className="flex-shrink-0 w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-cfh-green flex items-center justify-center bg-cfh-dark-lighter">
                                    <i className="fas fa-church text-4xl text-cfh-green"></i>
                                </div>
                                <div className="md:text-left text-center flex-grow">
                                    <h3 className="text-2xl font-bold text-white mb-1">Pastor Bernard Kanoi</h3>
                                    <p className="text-lg font-semibold text-cfh-gold mb-2">Families and HopeCells</p>
                                    <p className="text-gray-300 text-sm lg:text-base">Dedicated to building strong family units and fostering deep spiritual connections within small groups.</p>
                                </div>
                            </div>

                            <div className="bg-cfh-dark rounded-xl shadow-2xl p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-center card-accent leader-card">
                                <div className="flex-shrink-0 w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-cfh-green flex items-center justify-center bg-cfh-dark-lighter">
                                    <i className="fas fa-hands-clapping text-4xl text-cfh-green"></i>
                                </div>
                                <div className="md:text-left text-center flex-grow">
                                    <h3 className="text-2xl font-bold text-white mb-1">Pastor Edward Kigera</h3>
                                    <p className="text-lg font-semibold text-cfh-gold mb-2">Administration & Worship</p>
                                    <p className="text-gray-300 text-sm lg:text-base">Oversees the church's operational integrity and ensures an atmosphere of vibrant, authentic worship.</p>
                                </div>
                            </div>

                            <div className="bg-cfh-dark rounded-xl shadow-2xl p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-center card-accent leader-card">
                                <div className="flex-shrink-0 w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-cfh-green flex items-center justify-center bg-cfh-dark-lighter">
                                    <i className="fas fa-child-reaching text-4xl text-cfh-green"></i>
                                </div>
                                <div className="md:text-left text-center flex-grow">
                                    <h3 className="text-2xl font-bold text-white mb-1">Pastor Purity Waithira</h3>
                                    <p className="text-lg font-semibold text-cfh-gold mb-2">Kids Connect</p>
                                    <p className="text-gray-300 text-sm lg:text-base">Passionate about raising the next generation in faith through engaging and safe children's ministry programs.</p>
                                </div>
                            </div>

                            <div className="bg-cfh-dark rounded-xl shadow-2xl p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-center border-t-4 border-cfh-green leader-card">
                                <div className="flex-shrink-0 w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-cfh-gold flex items-center justify-center bg-cfh-dark-lighter">
                                    <i className="fas fa-hammer text-4xl text-cfh-gold"></i>
                                </div>
                                <div className="md:text-left text-center flex-grow">
                                    <h3 className="text-2xl font-bold text-white mb-1">Victor Miwirigi</h3>
                                    <p className="text-lg font-semibold text-cfh-green mb-2">Deacon (Chair, Facilities and Finance)</p>
                                    <p className="text-gray-300 text-sm lg:text-base">Provides oversight for the church's physical assets and financial stability with prudence and wisdom.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-20 bg-gray-900/80 backdrop-blur-sm border-t border-white/5">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-extrabold text-cfh-green uppercase tracking-widest mb-2">Board of Elders</h2>
                            <div className="h-1 w-20 bg-cfh-gold mx-auto"></div>
                        </div>

                        <div className="max-w-5xl mx-auto space-y-8">
                            <div className="bg-cfh-dark rounded-xl shadow-2xl p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-center card-accent leader-card">
                                <div className="flex-shrink-0 w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-cfh-green-hover flex items-center justify-center bg-cfh-dark-lighter">
                                    <i className="fas fa-user text-4xl text-gray-500"></i>
                                </div>
                                <div className="md:text-left text-center flex-grow">
                                    <h3 className="text-2xl font-bold text-white mb-1">Elder Name</h3>
                                    <p className="text-lg font-semibold text-cfh-green mb-2">Elder, CFH Chapel</p>
                                    <p className="text-gray-300 text-sm lg:text-base">Providing spiritual oversight and governance to lead the congregation toward the CFH vision and Delivering Hope mission.</p>
                                </div>
                            </div>

                            <div className="bg-cfh-dark rounded-xl shadow-2xl p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-center card-accent leader-card">
                                <div className="flex-shrink-0 w-28 h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-cfh-green-hover flex items-center justify-center bg-cfh-dark-lighter">
                                    <i className="fas fa-user text-4xl text-gray-500"></i>
                                </div>
                                <div className="md:text-left text-center flex-grow">
                                    <h3 className="text-2xl font-bold text-white mb-1">Elder Name</h3>
                                    <p className="text-lg font-semibold text-cfh-green mb-2">Elder, CFH Chapel</p>
                                    <p className="text-gray-300 text-sm lg:text-base">Fostering spiritual growth and maintaining the integrity of our faith community through prayerful leadership.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </React.Fragment>
    );
};

export default Leadership;
