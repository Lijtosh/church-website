# CFH Chapel - Payment Processing System

Welcome to the CFH Chapel payment integration project! This directory contains a complete, production-ready payment processing system for your website supporting both **PayPal** and **M-Pesa** payments.

## 📋 Quick Overview

This project provides:
- ✅ **PayPal Integration** - Accept international payments
- ✅ **M-Pesa Integration** - Accept mobile money payments in Kenya
- ✅ **Flask Backend API** - RESTful endpoints for payment processing
- ✅ **Frontend Forms** - Interactive payment forms in Payment.html
- ✅ **Transaction Logging** - Complete audit trail of all payments
- ✅ **Docker Support** - Easy deployment
- ✅ **Production Ready** - Security-first implementation

## 📁 Project Structure

```
CFH project/
├── backend/                           # 🔧 Payment backend (Flask)
│   ├── app.py                        # Main application
│   ├── payment_processors/           # PayPal & M-Pesa integrations
│   ├── requirements.txt              # Python dependencies
│   ├── .env.example                  # Configuration template
│   ├── start.sh                      # Quick start script
│   ├── Dockerfile                    # Docker image
│   └── README.md                     # Backend documentation
│
├── Website/Templates/
│   └── Payment.html                  # 🎨 Updated payment page
│
├── 📚 Documentation Files
│   ├── QUICK_START_CHECKLIST.md       # ✓ Start here!
│   ├── PAYMENT_SETUP_GUIDE.md         # Detailed setup guide
│   ├── IMPLEMENTATION_SUMMARY.md      # What was created
│   ├── ARCHITECTURE.md                # System design
│   └── README.md                      # This file
│
└── tools/                            # Additional tools
```

## 🚀 Getting Started in 5 Minutes

### Step 1: Read the Quick Start Checklist
👉 **[QUICK_START_CHECKLIST.md](QUICK_START_CHECKLIST.md)** - Follow this checklist for step-by-step setup

### Step 2: Install Backend Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### Step 3: Configure Credentials
```bash
cp backend/.env.example backend/.env
# Edit .env with your PayPal and M-Pesa credentials
```

### Step 4: Run the Backend
```bash
cd backend
python app.py
```

Server starts on: `http://localhost:5000`

### Step 5: Test the Frontend
Open `Website/Templates/Payment.html` in your browser and test the payment forms!

## 📚 Documentation Files

Read these in order:

| File | Purpose | Read Time |
|------|---------|-----------|
| **[QUICK_START_CHECKLIST.md](QUICK_START_CHECKLIST.md)** | Step-by-step setup guide | 5 min |
| **[PAYMENT_SETUP_GUIDE.md](PAYMENT_SETUP_GUIDE.md)** | Detailed setup & API reference | 15 min |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | System design & data flow | 10 min |
| **[backend/README.md](backend/README.md)** | Backend API documentation | 10 min |
| **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** | What was created | 5 min |

## 💡 Key Features

### PayPal
- ✅ Order creation and capture
- ✅ Multiple currency support (USD, EUR, GBP)
- ✅ Sandbox and production modes
- ✅ Transaction tracking

### M-Pesa
- ✅ STK Push (automatic PIN prompt)
- ✅ Phone number validation
- ✅ Callback handling
- ✅ Transaction status checking
- ✅ Range: KES 1 - KES 150,000

### Backend
- ✅ RESTful API with Flask
- ✅ CORS enabled
- ✅ Input validation
- ✅ Error handling
- ✅ Transaction logging
- ✅ Admin endpoints

### Frontend
- ✅ Interactive forms
- ✅ Client-side validation
- ✅ Real-time feedback
- ✅ Loading states
- ✅ Error messages

## 🔑 What You Need to Set Up

### PayPal
- Developer account: https://developer.paypal.com
- Sandbox credentials (for testing)
- Production credentials (when ready)

### M-Pesa
- Daraja API access: https://developer.safaricom.co.ke
- Consumer Key & Secret
- Passkey
- Business shortcode

## 📊 API Endpoints

### M-Pesa
- `POST /api/mpesa/initiate` - Start payment
- `GET /api/mpesa/status/{id}` - Check status
- `POST /api/mpesa/callback` - Receive confirmation

### PayPal
- `POST /api/paypal/create-order` - Create order
- `POST /api/paypal/capture-order` - Complete payment

### Admin
- `GET /api/payment-methods` - List methods
- `GET /api/transactions` - Get history
- `GET /health` - Health check

See [backend/README.md](backend/README.md) for full API reference.

## 🛠️ Configuration

All configuration is in `.env` file:

```env
# Flask
FLASK_ENV=development
FLASK_PORT=5000

# PayPal
PAYPAL_CLIENT_ID=your_id
PAYPAL_CLIENT_SECRET=your_secret
PAYPAL_SANDBOX=True

# M-Pesa
MPESA_CONSUMER_KEY=your_key
MPESA_CONSUMER_SECRET=your_secret
MPESA_PASSKEY=your_passkey
MPESA_SHORTCODE=174379
MPESA_CALLBACK_URL=https://yourdomain.com/api/mpesa/callback
```

**⚠️ Never commit `.env` file to version control!**

## 🚀 Deployment Options

### Development
```bash
python backend/app.py
```

### Production with Gunicorn
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 backend.app:app
```

### Docker
```bash
docker-compose up -d
```

See [PAYMENT_SETUP_GUIDE.md](PAYMENT_SETUP_GUIDE.md) for detailed deployment instructions.

## 📊 Transaction Data

All transactions are logged to `backend/data/transactions.json`:

```json
{
  "id": "transaction_id",
  "payment_method": "PayPal|MPesa",
  "amount": 1000,
  "currency": "KES|USD",
  "status": "completed|failed",
  "timestamp": "2024-01-11T10:30:45.123456"
}
```

## 🔐 Security Features

✅ Credentials in environment variables (not in code)
✅ Input validation on frontend and backend
✅ CORS protection
✅ Transaction audit trail
✅ Error handling without exposing sensitive data
✅ Phone number format validation
✅ Amount range validation
✅ HTTPS ready

## 🆘 Troubleshooting

### Issue: Port 5000 in use
```bash
lsof -i :5000
kill -9 <PID>
```

### Issue: Dependencies not installing
```bash
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall
```

### Issue: API not responding
- Check `.env` file has all required credentials
- Check backend is running on port 5000
- Check firewall/network settings

See [PAYMENT_SETUP_GUIDE.md](PAYMENT_SETUP_GUIDE.md) for more troubleshooting.

## 📱 Frontend Forms

The `Payment.html` has been updated with two interactive payment forms:

### M-Pesa Form
- Phone number input
- Amount input (KES 1-150,000)
- Real-time validation
- Status feedback

### PayPal Form
- Amount input
- Description (optional)
- Validation
- Redirect to PayPal

Both forms:
- Validate input
- Show loading states
- Display error/success messages
- Communicate with backend API

## 🧪 Testing

### Test Locally
1. Start backend: `python backend/app.py`
2. Open `Website/Templates/Payment.html`
3. Fill M-Pesa form: Phone: 254712345678, Amount: 100
4. Click "Give Now" and check response

### Test with PayPal Sandbox
1. Get sandbox credentials
2. Update `.env` with PAYPAL_SANDBOX=True
3. Use test buyer account provided by PayPal
4. Complete payment flow

### Test with M-Pesa
1. Use test shortcode: 174379
2. Use test phone: 254712345678
3. Verify callback handling
4. Check transaction logs

## 📈 What's Next

1. ✅ Get PayPal and M-Pesa credentials
2. ✅ Configure `.env` file
3. ✅ Start backend server
4. ✅ Test payment forms
5. ✅ Set up production environment
6. ✅ Deploy to server
7. ✅ Monitor transactions
8. ✅ Gather user feedback

## 🤝 Support

- **Setup Issues**: Check [PAYMENT_SETUP_GUIDE.md](PAYMENT_SETUP_GUIDE.md)
- **API Questions**: See [backend/README.md](backend/README.md)
- **Architecture**: Read [ARCHITECTURE.md](ARCHITECTURE.md)
- **Step-by-Step**: Follow [QUICK_START_CHECKLIST.md](QUICK_START_CHECKLIST.md)

## 📞 Contact

For questions or support on the payment integration, contact the development team.

## 📄 License

This payment system is part of the CFH Chapel project.

---

## Quick Links

- 🚀 [Quick Start Checklist](QUICK_START_CHECKLIST.md) - Start here!
- 📖 [Setup Guide](PAYMENT_SETUP_GUIDE.md) - Detailed instructions
- 🏗️ [Architecture](ARCHITECTURE.md) - System design
- 🔧 [Backend README](backend/README.md) - API reference
- ✅ [Implementation Summary](IMPLEMENTATION_SUMMARY.md) - What was created

---

**Status**: ✅ Ready for configuration and testing!

**Version**: 1.0.0
**Last Updated**: 11 January 2026

**Next Step**: 👉 Read [QUICK_START_CHECKLIST.md](QUICK_START_CHECKLIST.md)
