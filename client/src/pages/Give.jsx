import React, { useState } from 'react';
import axios from 'axios';

// Configure Axios with base URL for proxy
const api = axios.create({
    baseURL: '/api'
});

const Give = () => {
    // M-Pesa State
    const [mpesaPhone, setMpesaPhone] = useState('');
    const [mpesaAmount, setMpesaAmount] = useState('');
    const [mpesaLoading, setMpesaLoading] = useState(false);
    const [mpesaMessage, setMpesaMessage] = useState(null);

    // PayPal State
    const [paypalAmount, setPaypalAmount] = useState('');
    const [paypalDesc, setPaypalDesc] = useState('');
    const [paypalLoading, setPaypalLoading] = useState(false);
    const [paypalMessage, setPaypalMessage] = useState(null);

    const handleMpesaSubmit = async (e) => {
        e.preventDefault();
        setMpesaLoading(true);
        setMpesaMessage(null);

        // Validate and format phone number
        let phone = mpesaPhone.trim().replace(/\s+/g, '');

        // Handle different formats: +254, 254, 07, 01, 7, 1
        if (phone.startsWith('+254')) {
            phone = phone.substring(1);
        } else if (phone.startsWith('0')) {
            phone = '254' + phone.substring(1);
        } else if (phone.startsWith('7') || phone.startsWith('1')) {
            phone = '254' + phone;
        } else if (!phone.startsWith('254')) {
            phone = '254' + phone;
        }

        // Final validation
        if (!phone.startsWith('254') || phone.length !== 12) {
            setMpesaMessage({ type: 'error', text: 'Invalid phone number. Formats: +254712345678, 0712345678, 0112345678, or 254712345678' });
            setMpesaLoading(false);
            return;
        }

        try {
            const response = await api.post('/mpesa/initiate', {
                phoneNumber: phone,
                amount: mpesaAmount
            });

            if (response.data.success) {
                setMpesaMessage({ type: 'success', text: `✓ ${response.data.message} Your M-Pesa PIN prompt will appear shortly.` });
                setMpesaPhone('');
                setMpesaAmount('');
            } else {
                setMpesaMessage({ type: 'error', text: response.data.error || 'Failed to initiate payment' });
            }
        } catch (error) {
            setMpesaMessage({ type: 'error', text: error.response?.data?.error || 'Connection error. Please try again.' });
        } finally {
            setMpesaLoading(false);
        }
    };

    const handlePaypalSubmit = async (e) => {
        e.preventDefault();
        setPaypalLoading(true);
        setPaypalMessage(null);

        try {
            // Pass returnUrl if the backend needs it dynamically, 
            // but our backend controller constructs it based on ENV vars usually.
            // We'll rely on backend logic for simplicity or pass current origin.

            const response = await api.post('/paypal/create-order', {
                amount: paypalAmount,
                currency: 'USD',
                description: paypalDesc || 'Donation to CFH Chapel'
            });

            if (response.data.success && response.data.approvalUrl) {
                window.location.href = response.data.approvalUrl;
            } else {
                setPaypalMessage({ type: 'error', text: response.data.error || 'Failed to create PayPal order' });
                setPaypalLoading(false);
            }
        } catch (error) {
            setPaypalMessage({ type: 'error', text: error.response?.data?.error || 'Connection error. Please try again.' });
            setPaypalLoading(false);
        }
    };

    return (
        <main>
            <video autoPlay muted loop className="bg-video">
                <source src="/Static/JPG/hands-dancing-crowd-SBV-311318519-preview.mp4" type="video/mp4" />
            </video>

            <section className="text-center py-20 md:py-32 px-4 relative z-10">
                <div className="container mx-auto">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">Partner With Us in Ministry</h1>
                    <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-200 leading-relaxed">
                        Your generosity enables us to share hope, disciple believers, and serve our community.
                    </p>
                    <p className="mt-5 text-cfh-gold font-medium italic">We give out of love, gratitude, and obedience to God's Word.</p>
                </div>
            </section>

            <section className="py-16 bg-cfh-dark-lighter/90 backdrop-blur-md border-y border-white/5">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-white">Where Your Gift Goes</h2>
                        <p className="mt-2 text-lg text-cfh-gold">Your contributions fuel the mission God has given us.</p>
                    </div>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: 'fa-church', title: 'Worship Services', desc: 'Creating an inspiring and welcoming environment for people to experience God.' },
                            { icon: 'fa-users', title: 'Community Outreach', desc: 'Meeting practical needs and sharing the hope of Jesus in Ruiru and beyond.' },
                            { icon: 'fa-child-reaching', title: 'Next Generation', desc: 'Investing in our kids and youth ministries to build a strong foundation of faith.' },
                            { icon: 'fa-globe', title: 'Church Operations', desc: 'Maintaining our facilities and supporting our staff to keep ministry moving forward.' },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-cfh-dark p-8 rounded-xl shadow-lg border border-white/5">
                                <i className={`fas ${item.icon} text-4xl text-cfh-gold mb-4`}></i>
                                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                <p className="text-gray-400 mt-2">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-white">Choose a Way to Give</h2>
                        <p className="mt-2 text-lg text-gray-400">Select your preferred method below. Thank you for your faithfulness.</p>
                    </div>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

                        {/* M-PESA CARD */}
                        <div className="payment-card rounded-xl p-8 shadow-2xl flex flex-col items-center">
                            <img src="/Static/JPG/1200px-M-PESA_LOGO-01.svg.png" alt="M-Pesa Logo" className="h-16 object-contain mb-4" />
                            <h3 className="text-2xl font-bold text-white text-center">Give via M-Pesa</h3>
                            <p className="text-gray-300 mt-2 text-center">Donate using M-Pesa STK Push</p>
                            <p className="text-sm text-gray-400 mb-6 mt-2 text-center">A simple and secure way to give locally.</p>

                            <form onSubmit={handleMpesaSubmit} className="w-full space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-200 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        value={mpesaPhone}
                                        onChange={(e) => setMpesaPhone(e.target.value)}
                                        placeholder="+254712345678, 0712345678, or 0112345678"
                                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cfh-gold"
                                        required
                                    />
                                    <p className="text-xs text-gray-400 mt-1">Accepts: +254, 254, 07, or 01 formats</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-200 mb-2">Amount (KES)</label>
                                    <input
                                        type="number"
                                        value={mpesaAmount}
                                        onChange={(e) => setMpesaAmount(e.target.value)}
                                        placeholder="1000" min="1" max="150000"
                                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cfh-gold"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={mpesaLoading}
                                    className="w-full px-6 py-3 bg-cfh-gold text-cfh-dark font-bold rounded-md shadow-xl hover:bg-cfh-gold-hover transition duration-300 transform hover:scale-105 mt-6 disabled:opacity-50 disabled:cursor-not-allowed">
                                    {mpesaLoading ? (
                                        <span><i className="fas fa-spinner fa-spin mr-2"></i>Processing...</span>
                                    ) : 'Give Now'}
                                </button>

                                {mpesaMessage && (
                                    <div className={`p-3 rounded text-sm text-center ${mpesaMessage.type === 'success' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'}`}>
                                        {mpesaMessage.text}
                                    </div>
                                )}
                            </form>
                        </div>

                        {/* PAYPAL CARD */}
                        <div className="payment-card rounded-xl p-8 shadow-2xl flex flex-col items-center">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal Logo" className="h-16 object-contain mb-4" />
                            <h3 className="text-2xl font-bold text-white text-center">Give via PayPal</h3>
                            <p className="text-gray-300 mt-2 text-center">Donate securely through PayPal</p>
                            <p className="text-sm text-gray-400 mb-6 mt-2 text-center">Ideal for international gifts.</p>

                            <form onSubmit={handlePaypalSubmit} className="w-full space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-200 mb-2">Amount (USD)</label>
                                    <input
                                        type="number"
                                        value={paypalAmount}
                                        onChange={(e) => setPaypalAmount(e.target.value)}
                                        placeholder="50.00" min="0.01" step="0.01"
                                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cfh-gold"
                                        required
                                    />
                                    <p className="text-xs text-gray-400 mt-1">Minimum: $0.01</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-200 mb-2">Description (Optional)</label>
                                    <input
                                        type="text"
                                        value={paypalDesc}
                                        onChange={(e) => setPaypalDesc(e.target.value)}
                                        placeholder="e.g., Weekly Tithe"
                                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cfh-gold"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={paypalLoading}
                                    className="w-full px-6 py-3 bg-cfh-gold text-cfh-dark font-bold rounded-md shadow-xl hover:bg-cfh-gold-hover transition duration-300 transform hover:scale-105 mt-6 disabled:opacity-50 disabled:cursor-not-allowed">
                                    {paypalLoading ? (
                                        <span><i className="fas fa-spinner fa-spin mr-2"></i>Processing...</span>
                                    ) : 'Give Now'}
                                </button>

                                {paypalMessage && (
                                    <div className={`p-3 rounded text-sm text-center ${paypalMessage.type === 'success' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'}`}>
                                        {paypalMessage.text}
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Give;
