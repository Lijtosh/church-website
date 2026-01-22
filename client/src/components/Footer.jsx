import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-cfh-dark py-12 border-t border-cfh-dark-lighter mt-16 text-gray-400">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="mb-4 md:mb-0">
                        <Link to="/" className="flex items-center space-x-2 no-underline">
                            <img src="/Static/JPG/Final Logo ICON.png" alt="CFH Chapel Logo" className="h-12 w-auto" />
                            <span className="text-cfh-green font-bold text-xl">CFH CHAPEL</span>
                        </Link>
                        <br />
                        <p className="text-gray-400">Delivering Hope.</p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="hover:text-cfh-green transition duration-200">Home</Link></li>
                            <li><Link to="/about" className="hover:text-cfh-green transition duration-200">About Us</Link></li>
                            <li><Link to="/sermons" className="hover:text-cfh-green transition duration-200">Sermons</Link></li>
                            <li><Link to="/ministries" className="hover:text-cfh-green transition duration-200">Ministries</Link></li>
                            <li><Link to="/give" className="hover:text-cfh-green transition duration-200">Give</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center space-x-3"><i className="fas fa-location-dot w-4 text-center text-cfh-green"></i><span>Ruiru</span></li>
                            <li className="flex items-center space-x-3"><i className="fas fa-phone w-4 text-center text-cfh-green"></i><span>0791 043 805 | 0720 950 828</span></li>
                            <li className="flex items-center space-x-3"><i className="fas fa-envelope w-4 text-center text-cfh-green"></i><span>Connect@cfhchapel.com</span></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
                        <div className="flex space-x-4 mt-2">
                            <a href="https://www.facebook.com/cfhchapel" className="hover:text-cfh-green transition duration-200" target="_blank" rel="noreferrer"><i className="fab fa-facebook-f fa-2x"></i></a>
                            <a href="https://www.tiktok.com/@cfh_chapel" className="hover:text-cfh-green transition duration-200" target="_blank" rel="noreferrer"><i className="fab fa-tiktok fa-2x"></i></a>
                            <a href="https://www.instagram.com/cfh_chapel" className="hover:text-cfh-green transition duration-200" target="_blank" rel="noreferrer"><i className="fab fa-instagram fa-2x"></i></a>
                        </div>
                    </div>
                </div>
                <a href="#" className="text-cfh-green hover:text-white transition duration-200 text-sm font-bold mt-8 inline-block">Back to Top <i className="fas fa-arrow-up ml-1"></i></a>
                <div className="mt-8 border-t border-cfh-dark-lighter pt-8 text-center text-gray-500">
                    <p>© {currentYear} CFH Chapel. All Rights Reserved.</p>
                    <p className="mt-1">© {currentYear} Developed under legal Contract by Eng_Elijah_Kithinji, Kenya.</p>
                    <p className="mt-1">© {currentYear} Call/Sms +254 706 753 721.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
