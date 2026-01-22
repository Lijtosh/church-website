import axios from 'axios';
import dotenv from 'dotenv';
import { Buffer } from 'buffer';

// Load env vars
dotenv.config();

class MPesaService {
    constructor() {
        this.consumerKey = process.env.MPESA_CONSUMER_KEY;
        this.consumerSecret = process.env.MPESA_CONSUMER_SECRET;
        this.passkey = process.env.MPESA_PASSKEY;
        this.shortcode = process.env.MPESA_SHORTCODE;
        this.callbackUrl = process.env.MPESA_CALLBACK_URL;
        this.environment = process.env.MPESA_ENVIRONMENT || 'sandbox';

        // Switch between sandbox and production based on environment
        const isSandbox = this.environment === 'sandbox';
        this.baseUrl = isSandbox
            ? 'https://sandbox.safaricom.co.ke'
            : 'https://api.safaricom.co.ke';

        this.authUrl = `${this.baseUrl}/oauth/v1/generate`;
        this.stkPushUrl = `${this.baseUrl}/mpesa/stkpush/v1/processrequest`;
        this.queryUrl = `${this.baseUrl}/mpesa/stkpushquery/v1/query`;

        this.accessToken = null;
    }

    async getAccessToken() {
        try {
            const auth = Buffer.from(`${this.consumerKey}:${this.consumerSecret}`).toString('base64');

            const response = await axios.get(this.authUrl, {
                params: { grant_type: 'client_credentials' },
                headers: {
                    'Authorization': `Basic ${auth}`
                }
            });

            this.accessToken = response.data.access_token;
            return this.accessToken;

        } catch (error) {
            console.error('M-Pesa Auth Error:', error.response?.data || error.message);
            throw new Error('Failed to authenticate with M-Pesa');
        }
    }

    getPassword(timestamp) {
        const data = `${this.shortcode}${this.passkey}${timestamp}`;
        return Buffer.from(data).toString('base64');
    }

    formatPhoneNumber(phone) {
        // Remove all whitespace
        let p = phone.replace(/\s+/g, '').trim();

        // Handle different formats
        if (p.startsWith('+254')) {
            // +254712345678 -> 254712345678
            return p.substring(1);
        } else if (p.startsWith('254')) {
            // 254712345678 -> 254712345678 (already correct)
            return p;
        } else if (p.startsWith('0')) {
            // 0712345678 or 0112345678 -> 254712345678 or 254112345678
            return '254' + p.substring(1);
        } else if (p.startsWith('7') || p.startsWith('1')) {
            // 712345678 or 112345678 -> 254712345678 or 254112345678
            return '254' + p;
        }

        // Default: assume it needs 254 prefix
        return '254' + p;
    }

    async initiateStkPush(phoneNumber, amount, accountReference = 'CFH_DONATION', description = 'Donation to CFH Chapel') {
        try {
            const token = await this.getAccessToken();
            const timestamp = new Date().toISOString().replace(/[-T:\.Z]/g, '').substring(0, 14); // YYYYMMDDHHMMSS
            const password = this.getPassword(timestamp);

            const formattedPhone = this.formatPhoneNumber(phoneNumber);

            const payload = {
                BusinessShortCode: this.shortcode,
                Password: password,
                Timestamp: timestamp,
                TransactionType: 'CustomerPayBillOnline',
                Amount: parseInt(amount), // Amount must be integer
                PartyA: formattedPhone,
                PartyB: this.shortcode,
                PhoneNumber: formattedPhone,
                CallBackURL: this.callbackUrl,
                AccountReference: accountReference,
                TransactionDesc: description
            };

            const response = await axios.post(this.stkPushUrl, payload, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            // M-Pesa returns ResponseCode: '0' for success
            if (response.data.ResponseCode === '0') {
                return {
                    success: true,
                    checkoutRequestId: response.data.CheckoutRequestID,
                    message: 'STK Push initiated successfully. Check your phone.'
                };
            } else {
                return {
                    success: false,
                    error: response.data.ResponseDescription
                };
            }

        } catch (error) {
            console.error('M-Pesa Turn Push Error:', error.response?.data || error.message);
            return {
                success: false,
                error: error.response?.data?.errorMessage || error.message
            };
        }
    }

    processCallback(body) {
        try {
            const stkCallback = body.Body.stkCallback;
            const resultDesc = stkCallback.ResultDesc;
            const resultCode = stkCallback.ResultCode;

            if (resultCode === 0) {
                // Success
                const metadata = stkCallback.CallbackMetadata.Item;
                const amountItem = metadata.find(i => i.Name === 'Amount');
                const mpesaReceiptItem = metadata.find(i => i.Name === 'MpesaReceiptNumber');
                const phoneItem = metadata.find(i => i.Name === 'PhoneNumber');

                return {
                    success: true,
                    amount: amountItem?.Value,
                    transactionId: mpesaReceiptItem?.Value,
                    phoneNumber: phoneItem?.Value,
                    resultDesc
                };
            }

            return {
                success: false,
                resultDesc
            };
        } catch (error) {
            console.error('Callback process error', error);
            return { success: false, error: 'Failed to process callback' };
        }
    }
}

export default new MPesaService();
