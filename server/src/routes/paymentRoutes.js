import express from 'express';
import {
    createPayPalOrder,
    capturePayPalOrder,
    initiateMPesa,
    mpesaCallback
} from '../controllers/PaymentController.js';

const router = express.Router();

router.post('/paypal/create-order', createPayPalOrder);
router.post('/paypal/capture-order', capturePayPalOrder);
router.post('/mpesa/initiate', initiateMPesa);
router.post('/mpesa/callback', mpesaCallback);

export default router;
