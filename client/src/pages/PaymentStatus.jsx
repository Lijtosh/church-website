import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';

const PaymentStatus = () => {
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState('processing'); // processing, success, error, cancel
    const [message, setMessage] = useState('Verifying payment...');

    useEffect(() => {
        const token = searchParams.get('token');
        const orderId = searchParams.get('token'); // PayPal uses token as ID often in return URL

        // Check path for success or cancel logic if needed, but usually we just capture
        // Assuming this component is mounted at /payment/success or similar wrapper

        const verifyPayment = async () => {
            try {
                if (!token) {
                    setStatus('error');
                    setMessage('Invalid payment token.');
                    return;
                }

                const response = await axios.post('/api/paypal/capture-order', {
                    orderID: token
                });

                if (response.data.success) {
                    setStatus('success');
                    setMessage('Thank you! Your donation has been received successfully.');
                } else {
                    setStatus('error');
                    setMessage(response.data.error || 'Payment verification failed.');
                }

            } catch (error) {
                console.error(error);
                setStatus('error');
                setMessage('An error occurred while verifying the payment.');
            }
        };

        // Only verify if we are in a "processing" state and have a token
        // You might want to distinguish between success/cancel routes in parent
        if (window.location.pathname.includes('cancel')) {
            setStatus('cancel');
            setMessage('You have cancelled the donation process.');
        } else {
            verifyPayment();
        }
    }, [searchParams]);

    return (
        <div className="min-h-[60vh] flex items-center justify-center text-center px-4">
            <div className="max-w-md w-full bg-cfh-dark-lighter p-8 rounded-xl shadow-2xl border border-white/10">

                {status === 'processing' && (
                    <div className="flex flex-col items-center">
                        <i className="fas fa-spinner fa-spin text-4xl text-cfh-gold mb-4"></i>
                        <h2 className="text-2xl font-bold text-white mb-2">Processing Payment</h2>
                        <p className="text-gray-300">{message}</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-green-900 rounded-full flex items-center justify-center mb-4">
                            <i className="fas fa-check text-3xl text-green-400"></i>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Donation Successful!</h2>
                        <p className="text-gray-300 mb-6">{message}</p>
                        <Link to="/" className="bg-cfh-green text-white px-6 py-2 rounded-full font-bold hover:bg-cfh-green-hover transition">
                            Return Home
                        </Link>
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-red-900 rounded-full flex items-center justify-center mb-4">
                            <i className="fas fa-times text-3xl text-red-400"></i>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Payment Failed</h2>
                        <p className="text-gray-300 mb-6">{message}</p>
                        <Link to="/give" className="bg-cfh-gold text-cfh-dark px-6 py-2 rounded-full font-bold hover:bg-cfh-gold-hover transition">
                            Try Again
                        </Link>
                    </div>
                )}

                {status === 'cancel' && (
                    <div className="flex flex-col items-center">
                        <i className="fas fa-ban text-4xl text-gray-400 mb-4"></i>
                        <h2 className="text-2xl font-bold text-white mb-2">Payment Cancelled</h2>
                        <p className="text-gray-300 mb-6">{message}</p>
                        <Link to="/give" className="border border-gray-500 text-gray-300 px-6 py-2 rounded-full font-bold hover:bg-gray-800 transition">
                            Return to Giving
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PaymentStatus;
