# CFH Chapel Payment Integration Guide

This guide explains how to set up and deploy the PayPal and M-Pesa payment system for CFH Chapel.

## Project Structure

```
backend/
├── app.py                          # Main Flask application
├── payment_processors/
│   ├── __init__.py
│   ├── paypal_processor.py        # PayPal API integration
│   ├── mpesa_processor.py         # M-Pesa Daraja API integration
│   └── payment_handler.py         # Transaction logging and management
├── data/
│   └── transactions.json          # Transaction records (auto-created)
├── logs/                          # Log files (auto-created)
├── requirements.txt               # Python dependencies
├── .env.example                   # Environment variables template
└── .env                          # Your actual credentials (create from .env.example)

Website/Templates/
└── Payment.html                   # Updated with payment forms
```

## Prerequisites

- Python 3.7+
- pip (Python package manager)
- PayPal Developer Account
- M-Pesa Daraja API Credentials

## Installation

### 1. Install Python Dependencies

```bash
cd /home/monteli/Desktop/CFH\ project/backend
pip install -r requirements.txt
```

### 2. Create Environment Configuration

Copy the example file and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```
PAYPAL_CLIENT_ID=your_actual_client_id
PAYPAL_CLIENT_SECRET=your_actual_secret
PAYPAL_SANDBOX=True

MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_PASSKEY=your_passkey
MPESA_SHORTCODE=174379
MPESA_CALLBACK_URL=https://yourdomain.com/api/mpesa/callback
```

## PayPal Setup

### Getting PayPal Credentials

1. Go to [PayPal Developer](https://developer.paypal.com)
2. Sign up or log in with your PayPal account
3. Create a new app in the Sandbox environment
4. Copy:
   - **Client ID**
   - **Client Secret**
5. Paste these into your `.env` file

### PayPal Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/paypal/create-order` | POST | Initiate payment |
| `/api/paypal/capture-order` | POST | Complete payment |
| `/api/paypal/cancel` | GET | Handle cancellation |

### Testing PayPal

For sandbox testing, use these test accounts:
- **Business Account**: sb-seller@example.com (merchant)
- **Buyer Account**: sb-buyer@example.com (customer)

Both have password: `123456` (test credentials)

## M-Pesa Setup

### Getting M-Pesa Daraja API Credentials

1. Go to [M-Pesa Developer](https://developer.safaricom.co.ke)
2. Register/Log in with your account
3. Create an App and get:
   - **Consumer Key**
   - **Consumer Secret**
4. Register for **Lipa na M-Pesa Online** (STK Push)
5. Get your:
   - **Business Shortcode**: 174379 (test) or your actual shortcode
   - **Passkey**: Your Lipa na M-Pesa Online Passkey

### Testing M-Pesa

For sandbox testing:
- Use test phone number: **254712345678**
- Test shortcode: **174379**

For production, register a real M-Pesa business account.

### M-Pesa Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/mpesa/initiate` | POST | Start STK Push |
| `/api/mpesa/callback` | POST | Handle payment callback |
| `/api/mpesa/status/<id>` | GET | Check transaction status |

## Running the Backend

### Development Mode

```bash
cd /home/monteli/Desktop/CFH\ project/backend
python app.py
```

The server will start on `http://localhost:5000`

### Production Deployment

For production, use a WSGI server like Gunicorn:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## API Endpoints Reference

### PayPal - Create Order

**Request:**
```bash
curl -X POST http://localhost:5000/api/paypal/create-order \
  -H "Content-Type: application/json" \
  -d '{
    "amount": "50.00",
    "currency": "USD",
    "description": "Weekly Tithe"
  }'
```

**Response:**
```json
{
  "success": true,
  "order_id": "5O190127949....",
  "approval_url": "https://www.sandbox.paypal.com/...",
  "status": "CREATED"
}
```

### PayPal - Capture Order

**Request:**
```bash
curl -X POST http://localhost:5000/api/paypal/capture-order \
  -H "Content-Type: application/json" \
  -d '{
    "orderID": "5O190127949...."
  }'
```

### M-Pesa - Initiate STK Push

**Request:**
```bash
curl -X POST http://localhost:5000/api/mpesa/initiate \
  -H "Content-Type: application/json" \
  -d '{
    "phone_number": "254712345678",
    "amount": "1000"
  }'
```

**Response:**
```json
{
  "success": true,
  "checkout_request_id": "ws_CO_123456789",
  "response_message": "Success. Request accepted for processing",
  "message": "STK Push initiated successfully. Check your phone for prompt."
}
```

### M-Pesa - Check Status

**Request:**
```bash
curl http://localhost:5000/api/mpesa/status/ws_CO_123456789
```

## Transaction Logging

All transactions are logged to `data/transactions.json` with the following structure:

```json
{
  "id": "transaction_id",
  "payment_method": "PayPal|MPesa",
  "amount": 1000,
  "currency": "KES|USD",
  "status": "completed|failed",
  "timestamp": "2024-01-11T10:30:45.123456",
  "payer_email": "user@example.com",
  "phone_number": "254712345678",
  "metadata": {}
}
```

## Admin Features

### Get Transaction History

```bash
curl http://localhost:5000/api/transactions
```

### Get Statistics

Access transaction statistics via the admin panel (to be implemented).

## Security Considerations

1. **HTTPS Only**: Always use HTTPS in production
2. **API Keys**: Never commit `.env` file to version control
3. **CORS**: Configure CORS properly for your domain
4. **Rate Limiting**: Implement rate limiting for production
5. **Validation**: All inputs are validated on both frontend and backend
6. **Logging**: All transactions are logged for audit purposes

## Troubleshooting

### PayPal Issues

**Error: "401 Unauthorized"**
- Verify your Client ID and Client Secret are correct
- Ensure PAYPAL_SANDBOX is set correctly
- Check that credentials match the environment (sandbox vs production)

**Error: "Invalid return URL"**
- PAYPAL_RETURN_URL must be publicly accessible
- For testing, use a tunneling service like ngrok

### M-Pesa Issues

**Error: "Invalid shortcode"**
- Verify the shortcode matches your registered business
- For testing, use 174379
- For production, use your actual shortcode

**Error: "Invalid phone number"**
- Phone must be in format: 254712345678
- Remove leading 0 or +
- Must be exactly 12 digits starting with 254

**Error: "Callback not received"**
- Ensure MPESA_CALLBACK_URL is publicly accessible
- Check firewall/security group settings
- Verify URL is HTTPS for production

## Testing

### Frontend Testing

1. Open `Payment.html` in browser
2. Fill in payment details
3. Click "Give Now"
4. Complete payment in popup/redirect

### API Testing (cURL)

Use the examples above to test endpoints directly.

### Integration Testing

```bash
# Test M-Pesa with test number
curl -X POST http://localhost:5000/api/mpesa/initiate \
  -H "Content-Type: application/json" \
  -d '{
    "phone_number": "254712345678",
    "amount": "100"
  }'
```

## Deployment Checklist

- [ ] All credentials configured in `.env`
- [ ] HTTPS certificate obtained
- [ ] Callback URLs updated for production
- [ ] CORS configured for your domain
- [ ] Rate limiting implemented
- [ ] Error handling tested
- [ ] Logging verified
- [ ] Database backup strategy set up
- [ ] Monitor logs regularly

## Support & Documentation

- [PayPal API Docs](https://developer.paypal.com/docs)
- [M-Pesa Daraja Docs](https://developer.safaricom.co.ke/docs)
- [Flask Documentation](https://flask.palletsprojects.com)

## License

This payment system is part of the CFH Chapel project.

## Questions?

Contact the development team for support on payment integration issues.
