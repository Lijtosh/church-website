import React from 'react';

const StatementOfFaith = () => {
    return (
        <React.Fragment>
            <div className="bg-video-wrapper">
                <video autoPlay muted loop className="w-full h-full object-cover filter brightness-[0.5] blur-[1px]">
                    <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
                </video>
            </div>
            <div className="content-overlay"></div>

            <main className="relative z-10" id="main-content">
                <section className="py-32 bg-content-dark text-center shadow-inner">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
                            OUR <span className="text-cfh-green">CORE BELIEFS</span>
                        </h1>
                        <p className="text-xl text-cfh-gold max-w-3xl mx-auto drop-shadow-md">
                            We are grounded in Scripture and reflect the historic Christian faith, ensuring a solid foundation for every member.
                        </p>
                    </div>
                </section>

                <section className="py-20 bg-gray-900/90">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ counterReset: 'belief-counter' }}>
                            {[
                                { title: "The Bible", icon: "fa-book-bible", desc: "We believe in God’s inspired, infallible, and authoritative Word—the final standard for faith and life." },
                                { title: "The Trinity", icon: "fa-person-praying", desc: "We believe in one God eternally existing as Father, Son, and Holy Spirit—three in one." },
                                { title: "Jesus Christ", icon: "fa-cross", desc: "He is fully God and fully man, our substitutionary sacrifice, and the only Savior of the world." },
                                { title: "Salvation", icon: "fa-hand-holding-heart", desc: "It is received by grace through faith in Christ alone, resulting in forgiveness and eternal life." },
                                { title: "The Holy Spirit", icon: "fa-fire", desc: "He lives in all believers, empowering us for godly living, spiritual gifts, and effective service." },
                                { title: "The Church", icon: "fa-people-group", desc: "We are the Body of Christ united by the Spirit, called to worship and to make disciples of all nations." },
                                { title: "Ordinances", icon: "fa-bread-slice", desc: "Baptism and Communion are practices that reflect our public faith and obedience to Christ’s commands." },
                                { title: "The Second Coming", icon: "fa-cloud-arrow-up", desc: "We believe in the personal and physical return of Christ to receive His Church and establish His reign." }
                            ].map((belief, idx) => (
                                <div key={idx} className="belief-card relative bg-cfh-dark rounded-xl shadow-2xl p-6 pt-10 border-b-4 border-cfh-gold">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <i className={`fas ${belief.icon} text-2xl text-cfh-green`}></i>
                                        <h3 className="text-xl font-bold text-white">{belief.title}</h3>
                                    </div>
                                    <p className="text-gray-400">{belief.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-16 bg-cfh-dark-lighter/90 text-center">
                    <h2 className="text-3xl font-extrabold text-white mb-4">Want to Grow in Your Faith?</h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-6">
                        Our beliefs are the foundation for our discipleship programs and ministries.
                    </p>
                    <a href="/leadership" className="px-8 py-3 bg-cfh-green text-white font-bold text-lg rounded-full shadow-xl hover:bg-cfh-green-hover transition duration-300 no-underline inline-block">
                        Meet Our Leaders
                    </a>
                </section>
            </main>
        </React.Fragment>
    );
};

export default StatementOfFaith;
