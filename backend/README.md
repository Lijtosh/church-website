# CFH Chapel Payment Backend

A Flask-based payment processing system integrated with PayPal and M-Pesa (Daraja API) for the CFH Chapel website.

## Features

✅ **PayPal Integration**
- Order creation and capture
- Support for multiple currencies
- Sandbox and production modes
- Transaction logging

✅ **M-Pesa Integration**
- STK Push for seamless mobile payments
- Callback handling
- Transaction status checking
- Support for Kenyan phone numbers

✅ **Transaction Management**
- Automatic transaction logging
- Transaction history tracking
- Payment statistics
- Admin reports

✅ **Security**
- Input validation on all endpoints
- Error handling and logging
- CORS support
- Environment-based configuration

## Quick Start

### 1. Prerequisites

- Python 3.7+
- pip package manager

### 2. Setup

```bash
# Navigate to backend directory
cd /home/monteli/Desktop/CFH\ project/backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your PayPal and M-Pesa credentials
```

### 3. Run the Server

```bash
python3 app.py
```

Server will start on `http://localhost:5000`

### 4. Using the Quick Start Script

```bash
chmod +x start.sh
./start.sh
```

## Configuration

### PayPal Setup

1. Get credentials from [PayPal Developer](https://developer.paypal.com)
2. Add to `.env`:
```
PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=your_client_secret
PAYPAL_SANDBOX=True
PAYPAL_RETURN_URL=http://localhost:5000/api/paypal/return
PAYPAL_CANCEL_URL=http://localhost:5000/api/paypal/cancel
```

### M-Pesa Setup

1. Get credentials from [M-Pesa Developer](https://developer.safaricom.co.ke)
2. Add to `.env`:
```
MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_PASSKEY=your_passkey
MPESA_SHORTCODE=174379
MPESA_CALLBACK_URL=https://yourdomain.com/api/mpesa/callback
```

## API Endpoints

### PayPal Endpoints

#### Create Order
```
POST /api/paypal/create-order
Content-Type: application/json

{
  "amount": "50.00",
  "currency": "USD",
  "description": "Weekly Tithe"
}
```

#### Capture Order
```
POST /api/paypal/capture-order
Content-Type: application/json

{
  "orderID": "order_id_from_paypal"
}
```

### M-Pesa Endpoints

#### Initiate STK Push
```
POST /api/mpesa/initiate
Content-Type: application/json

{
  "phone_number": "254712345678",
  "amount": "1000"
}
```

#### Check Transaction Status
```
GET /api/mpesa/status/{checkout_request_id}
```

#### Callback Handler
```
POST /api/mpesa/callback
```

### General Endpoints

#### Get Payment Methods
```
GET /api/payment-methods
```

#### Get Transactions (Admin)
```
GET /api/transactions
```

#### Health Check
```
GET /health
```

## Project Structure

```
backend/
├── app.py                      # Main Flask application
├── payment_processors/
│   ├── __init__.py
│   ├── paypal_processor.py    # PayPal integration
│   ├── mpesa_processor.py     # M-Pesa integration
│   └── payment_handler.py     # Transaction management
├── data/
│   └── transactions.json      # Transaction records
├── logs/                       # Application logs
├── requirements.txt            # Dependencies
├── .env.example               # Configuration template
├── Dockerfile                 # Docker image
├── docker-compose.yml         # Docker Compose config
├── start.sh                   # Quick start script
└── README.md                  # This file
```

## Testing

### Test PayPal

1. Get test credentials from sandbox
2. Use test buyer account: sb-buyer@example.com / 123456
3. Verify payment flow

### Test M-Pesa

1. Use test shortcode: 174379
2. Use test phone: 254712345678
3. Check transaction logs in data/transactions.json

## Deployment

### Using Docker

```bash
docker-compose up -d
```

### Using Gunicorn (Production)

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Using Systemd (Linux)

Create `/etc/systemd/system/cfh-payment.service`:
```ini
[Unit]
Description=CFH Chapel Payment Backend
After=network.target

[Service]
Type=notify
User=www-data
WorkingDirectory=/home/monteli/Desktop/CFH project/backend
ExecStart=/home/monteli/Desktop/CFH project/backend/venv/bin/python app.py
Restart=always

[Install]
WantedBy=multi-user.target
```

Then:
```bash
sudo systemctl daemon-reload
sudo systemctl start cfh-payment
sudo systemctl enable cfh-payment
```

## Frontend Integration

The frontend (Payment.html) communicates with the backend via JavaScript:

```javascript
// M-Pesa Payment
fetch('http://localhost:5000/api/mpesa/initiate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    phone_number: '254712345678',
    amount: 1000
  })
})

// PayPal Payment
fetch('http://localhost:5000/api/paypal/create-order', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    amount: '50.00',
    currency: 'USD'
  })
})
```

## Logging

Logs are saved to `logs/` directory with the following levels:
- **INFO**: Normal operations
- **WARNING**: Payment warnings
- **ERROR**: Failed transactions and errors

View logs:
```bash
tail -f logs/app.log
```

## Transaction Records

All transactions are logged to `data/transactions.json`:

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

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Module Import Errors

```bash
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### PayPal Credential Issues

- Verify credentials in `.env`
- Check PAYPAL_SANDBOX matches your endpoint
- Ensure credentials are for the same account type

### M-Pesa Callback Not Working

- Verify callback URL is public and HTTPS
- Check firewall settings
- Test with curl: `curl -X POST https://yourdomain.com/api/mpesa/callback -d '...'`

## Performance Tips

1. **Use Gunicorn with multiple workers** for production
2. **Enable caching** for payment methods endpoint
3. **Implement rate limiting** to prevent abuse
4. **Monitor logs regularly** for errors
5. **Backup transaction data** periodically

## Security Best Practices

1. ✅ Never commit `.env` file
2. ✅ Use HTTPS in production
3. ✅ Validate all inputs
4. ✅ Enable CORS for your domain only
5. ✅ Implement rate limiting
6. ✅ Keep dependencies updated
7. ✅ Monitor for suspicious transactions
8. ✅ Use strong API credentials

## Support

For issues or questions:
1. Check the [PAYMENT_SETUP_GUIDE.md](../PAYMENT_SETUP_GUIDE.md)
2. Review logs in `logs/` directory
3. Test endpoints with curl
4. Contact development team

## License

Part of CFH Chapel project

## Version History

- **v1.0.0** (2024-01-11): Initial release
  - PayPal integration
  - M-Pesa integration
  - Transaction logging
  - API endpoints
