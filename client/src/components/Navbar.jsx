import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <header className="sticky top-0 z-50 navbar-glass border-b border-white/10">
            <nav className="container mx-auto px-6 sm:px-8 lg:px-12 py-6 flex justify-between items-center gap-8">
                {/* Logo Section */}
                <Link to="/" className="flex items-center group no-underline flex-shrink-0">
                    <div className="relative">
                        <img
                            src="/Static/JPG/Final Logo ICON.png"
                            alt="CFH Chapel Logo"
                            className="h-20 w-auto transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-3 group-hover:drop-shadow-[0_0_15px_rgba(76,175,80,0.5)]"
                        />
                    </div>
                    <div className="ml-3 flex flex-col justify-center">
                        <span className="text-cfh-green font-extrabold text-3xl leading-none tracking-tight uppercase transition-all duration-300 group-hover:text-shadow-glow">
                            CFH CHAPEL
                        </span>
                        <span className="text-cfh-gold text-xs font-bold tracking-[0.2em] uppercase leading-none mt-1 transition-all duration-300 group-hover:tracking-[0.25em]">
                            Delivering Hope
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-1">
                    {/* Separator */}
                    <div className="h-8 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent mr-2"></div>
                    <Link
                        to="/"
                        className={`nav-link ${isActive('/') ? 'nav-link-active' : ''}`}
                    >
                        Home
                    </Link>
                    <Link
                        to="/visit"
                        className={`nav-link ${isActive('/visit') ? 'nav-link-active' : ''}`}
                    >
                        Plan Your Visit
                    </Link>
                    <Link
                        to="/about"
                        className={`nav-link ${isActive('/about') ? 'nav-link-active' : ''}`}
                    >
                        About us
                    </Link>
                    <Link
                        to="/sermons"
                        className={`nav-link ${isActive('/sermons') ? 'nav-link-active' : ''}`}
                    >
                        Sermons
                    </Link>
                    <Link
                        to="/ministries"
                        className={`nav-link ${isActive('/ministries') ? 'nav-link-active' : ''}`}
                    >
                        Ministries
                    </Link>
                    <Link
                        to="/give"
                        className={`nav-link ${isActive('/give') ? 'nav-link-active' : ''}`}
                    >
                        Give
                    </Link>
                    {/* Separator before CTA */}
                    <div className="h-8 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent mx-3"></div>

                    <Link
                        to="/contact"
                        className="px-7 py-2.5 bg-gradient-to-r from-cfh-green to-cfh-green-hover text-white rounded-full font-bold no-underline shadow-lg shadow-cfh-green/30 hover:shadow-cfh-green/50 hover:scale-105 transition-all duration-300 text-base hover:from-cfh-green-hover hover:to-cfh-green relative overflow-hidden group"
                    >
                        <span className="relative z-10">Contact Us</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-cfh-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-gray-300 hover:text-cfh-green transition-all duration-300 p-2 hover:bg-white/5 rounded-lg"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}></i>
                </button>
            </nav>

            {/* Mobile Menu */}
            <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="mobile-menu-bg border-t border-white/10">
                    <Link
                        to="/"
                        className={`mobile-nav-link ${isActive('/') ? 'mobile-nav-link-active' : ''}`}
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-home w-5"></i>
                        <span>Home</span>
                    </Link>
                    <Link
                        to="/visit"
                        className={`mobile-nav-link ${isActive('/visit') ? 'mobile-nav-link-active' : ''}`}
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-map-marker-alt w-5"></i>
                        <span>Plan Your Visit</span>
                    </Link>
                    <Link
                        to="/about"
                        className={`mobile-nav-link ${isActive('/about') ? 'mobile-nav-link-active' : ''}`}
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-info-circle w-5"></i>
                        <span>About us</span>
                    </Link>
                    <Link
                        to="/sermons"
                        className={`mobile-nav-link ${isActive('/sermons') ? 'mobile-nav-link-active' : ''}`}
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-book-open w-5"></i>
                        <span>Sermons</span>
                    </Link>
                    <Link
                        to="/ministries"
                        className={`mobile-nav-link ${isActive('/ministries') ? 'mobile-nav-link-active' : ''}`}
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-hands-helping w-5"></i>
                        <span>Ministries</span>
                    </Link>
                    <Link
                        to="/give"
                        className={`mobile-nav-link ${isActive('/give') ? 'mobile-nav-link-active' : ''}`}
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-heart w-5"></i>
                        <span>Give</span>
                    </Link>
                    <Link
                        to="/contact"
                        className="block mx-4 my-3 px-6 py-3 text-center bg-gradient-to-r from-cfh-green to-cfh-green-hover text-white rounded-full font-bold shadow-lg shadow-cfh-green/30 hover:shadow-cfh-green/50 hover:scale-[1.02] transition-all duration-300"
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-envelope mr-2"></i>
                        Contact Us
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
