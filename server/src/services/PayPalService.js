import axios from 'axios';
import dotenv from 'dotenv';


// Load env vars
dotenv.config();

class PayPalService {
    constructor() {
        this.clientId = process.env.PAYPAL_CLIENT_ID;
        this.clientSecret = process.env.PAYPAL_CLIENT_SECRET;
        this.isSandbox = process.env.PAYPAL_SANDBOX === 'true';

        this.baseUrl = this.isSandbox
            ? 'https://api.sandbox.paypal.com'
            : 'https://api.paypal.com';

        this.authUrl = `${this.baseUrl}/v1/oauth2/token`;
        this.ordersUrl = `${this.baseUrl}/v2/checkout/orders`;

        this.accessToken = null;
        this.tokenExpiry = null;
    }

    async getAccessToken() {
        // Check if token is valid (could implement expiry check here)
        // For now, fetch new one if not present
        if (this.accessToken) {
            return this.accessToken;
        }

        try {
            const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');

            const response = await axios.post(
                this.authUrl,
                'grant_type=client_credentials',
                {
                    headers: {
                        'Authorization': `Basic ${auth}`,
                        'Content-Type': 'application/x-www-form-urlencoded'
                    }
                }
            );

            this.accessToken = response.data.access_token;
            return this.accessToken;
        } catch (error) {
            console.error('PayPal Auth Error:', error.response?.data || error.message);
            throw new Error('Failed to authenticate with PayPal');
        }
    }

    async createOrder(amount, currency = 'USD', description = 'Donation', returnUrl, cancelUrl) {
        try {
            const token = await this.getAccessToken();

            const payload = {
                intent: 'CAPTURE',
                purchase_units: [
                    {
                        reference_id: 'CFH_DONATION',
                        description: description,
                        amount: {
                            currency_code: currency,
                            value: amount.toString()
                        }
                    }
                ],
                application_context: {
                    brand_name: 'CFH Chapel',
                    landing_page: 'BILLING',
                    user_action: 'PAY_NOW',
                    return_url: returnUrl,
                    cancel_url: cancelUrl
                }
            };

            const response = await axios.post(this.ordersUrl, payload, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            const orderData = response.data;
            const approvalLink = orderData.links.find(link => link.rel === 'approve');

            return {
                success: true,
                orderId: orderData.id,
                approvalUrl: approvalLink ? approvalLink.href : null,
                status: orderData.status
            };

        } catch (error) {
            console.error('PayPal Create Order Error:', error.response?.data || error.message);
            return {
                success: false,
                error: error.response?.data?.message || error.message
            };
        }
    }

    async captureOrder(orderId) {
        try {
            const token = await this.getAccessToken();
            const captureUrl = `${this.ordersUrl}/${orderId}/capture`;

            const response = await axios.post(captureUrl, {}, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            const data = response.data;
            let amount = 0;
            let payerEmail = null;

            // Extract details
            if (data.purchase_units?.[0]?.payments?.captures?.[0]) {
                amount = data.purchase_units[0].payments.captures[0].amount.value;
            }
            if (data.payer) {
                payerEmail = data.payer.email_address;
            }

            return {
                success: true,
                transactionId: data.id, // Capture ID or Order ID depending on flow
                orderId: orderId,
                status: data.status,
                amount: parseFloat(amount),
                payerEmail: payerEmail
            };

        } catch (error) {
            console.error('PayPal Capture Error:', error.response?.data || error.message);
            return {
                success: false,
                error: error.response?.data?.message || error.message
            };
        }
    }
}

export default new PayPalService();
