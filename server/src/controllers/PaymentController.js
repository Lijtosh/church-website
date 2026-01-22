import PayPalService from '../services/PayPalService.js';
import MPesaService from '../services/MPesaService.js';
import Transaction from '../models/Transaction.js';

export const createPayPalOrder = async (req, res) => {
    const { amount, currency } = req.body;
    try {
        const returnUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment/success`;
        const cancelUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment/cancel`;

        const result = await PayPalService.createOrder(amount, currency, 'Donation', returnUrl, cancelUrl);

        if (result.success) {
            // Log pending transaction
            await Transaction.create({
                id: result.orderId,
                paymentMethod: 'PayPal',
                amount: amount,
                currency: currency || 'USD',
                status: 'pending'
            });
            return res.json(result);
        }

        res.status(400).json(result);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const capturePayPalOrder = async (req, res) => {
    const { orderID } = req.body;
    try {
        const result = await PayPalService.captureOrder(orderID);

        if (result.success) {
            // Update transaction
            const transaction = await Transaction.findByPk(orderID);
            if (transaction) {
                transaction.status = 'completed';
                transaction.payerEmail = result.payerEmail;
                transaction.metadata = { transactionId: result.transactionId };
                await transaction.save();
            }
            return res.json(result);
        }

        res.status(400).json(result);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const initiateMPesa = async (req, res) => {
    const { phoneNumber, amount } = req.body;

    // Validation
    if (!phoneNumber || !amount) {
        return res.status(400).json({
            success: false,
            error: 'Phone number and amount are required'
        });
    }

    if (isNaN(amount) || amount < 1) {
        return res.status(400).json({
            success: false,
            error: 'Invalid amount. Must be a positive number'
        });
    }

    try {
        const result = await MPesaService.initiateStkPush(phoneNumber, amount);

        if (result.success) {
            await Transaction.create({
                id: result.checkoutRequestId, // Use Request ID as temp ID
                paymentMethod: 'MPesa',
                amount: amount,
                currency: 'KES',
                phoneNumber: phoneNumber,
                status: 'pending'
            });
            return res.json(result);
        }

        return res.status(400).json(result);
    } catch (error) {
        console.error('M-Pesa initiate error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

export const mpesaCallback = async (req, res) => {
    const result = MPesaService.processCallback(req.body);

    const checkoutRequestId = req.body.Body.stkCallback.CheckoutRequestID;

    if (checkoutRequestId) {
        const transaction = await Transaction.findByPk(checkoutRequestId);
        if (transaction) {
            if (result.success) {
                transaction.status = 'completed';
                transaction.metadata = { mpesaReceipt: result.transactionId };
                // We could update ID to mpesa receipt but PK change is hard, better store receipt in metadata
            } else {
                transaction.status = 'failed';
                transaction.metadata = { reason: result.resultDesc };
            }
            await transaction.save();
        }
    }

    res.json({ success: true });
};
