# System Architecture Diagram

## Overall System Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                     CFH CHAPEL WEBSITE                          │
│                      (Payment.html)                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ ┌──────────────────┐  ┌──────────────────┐             │   │
│  │ │ M-PESA FORM      │  │ PAYPAL FORM      │             │   │
│  │ │ - Phone Number   │  │ - Amount (USD)   │             │   │
│  │ │ - Amount (KES)   │  │ - Description    │             │   │
│  │ │ - Validation     │  │ - Validation     │             │   │
│  │ └──────────────────┘  └──────────────────┘             │   │
│  │          │                      │                       │   │
│  │          └──────────┬───────────┘                       │   │
│  │                     │                                   │   │
│  │                     ▼                                   │   │
│  │        JavaScript Frontend Handler                      │   │
│  │        - Form Validation                               │   │
│  │        - API Calls                                     │   │
│  │        - Error Handling                                │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                           │
                           │ HTTP/HTTPS
                           │
        ┌──────────────────▼──────────────────┐
        │                                     │
        │  FLASK BACKEND API                  │
        │  (Port 5000)                        │
        │                                     │
        │  ┌─────────────────────────────┐   │
        │  │  Routes/Endpoints           │   │
        │  │  - /api/mpesa/*             │   │
        │  │  - /api/paypal/*            │   │
        │  │  - /api/transactions        │   │
        │  │  - /health                  │   │
        │  └─────────────────────────────┘   │
        │                                     │
        │  ┌─────────────────────────────┐   │
        │  │  Payment Processors         │   │
        │  │  ┌─────────────────────┐    │   │
        │  │  │ PayPal Processor    │    │   │
        │  │  │ - Order Creation    │    │   │
        │  │  │ - Order Capture     │    │   │
        │  │  │ - Transaction Info  │    │   │
        │  │  └─────────────────────┘    │   │
        │  │  ┌─────────────────────┐    │   │
        │  │  │ M-Pesa Processor    │    │   │
        │  │  │ - STK Push          │    │   │
        │  │  │ - Callback Handler  │    │   │
        │  │  │ - Status Check      │    │   │
        │  │  └─────────────────────┘    │   │
        │  └─────────────────────────────┘   │
        │                                     │
        │  ┌─────────────────────────────┐   │
        │  │  Payment Handler            │   │
        │  │  - Transaction Logging      │   │
        │  │  - Data Storage             │   │
        │  │  - Statistics               │   │
        │  └─────────────────────────────┘   │
        │                                     │
        └──────────────────┬──────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
   ┌────────────┐   ┌──────────────┐   ┌──────────┐
   │   PAYPAL   │   │  M-PESA API  │   │ LOCAL DB │
   │    API     │   │ (Daraja)     │   │ (JSON)   │
   │ (Sandbox/  │   │              │   │          │
   │Production) │   │ - STK Push   │   │ - Trans  │
   │            │   │ - Callback   │   │ - Logs   │
   └────────────┘   │ - Status     │   └──────────┘
                    └──────────────┘
```

## Data Flow - M-Pesa Payment

```
User fills form (Phone + Amount)
        │
        ▼
Validate Input (Client-side)
        │
        ▼
POST /api/mpesa/initiate ──────►  Backend validates amount & phone
                                        │
                                        ▼
                                  Get M-Pesa Access Token
                                        │
                                        ▼
                                  Call M-Pesa STK Push API
                                        │
                                        ▼
                          Return checkout_request_id to frontend
                                        │
                                        ▼
                                   User enters PIN on phone
                                        │
                                        ▼
                      M-Pesa sends callback to MPESA_CALLBACK_URL
                                        │
                                        ▼
                    POST /api/mpesa/callback ──► Verify & Log Transaction
                                        │
                                        ▼
                              Write to transactions.json
                                        │
                                        ▼
                          Show success/failure to user
```

## Data Flow - PayPal Payment

```
User fills form (Amount + Description)
        │
        ▼
Validate Input (Client-side)
        │
        ▼
POST /api/paypal/create-order ──► Backend validates amount
                                        │
                                        ▼
                                  Get PayPal Access Token
                                        │
                                        ▼
                              Call PayPal Create Order API
                                        │
                                        ▼
                         Return order_id & approval_url
                                        │
                                        ▼
                    Redirect user to PayPal approval URL
                                        │
                                        ▼
                          User approves & returns (callback)
                                        │
                                        ▼
                   POST /api/paypal/capture-order
                                        │
                                        ▼
                          Call PayPal Capture API
                                        │
                                        ▼
                              Log Transaction
                                        │
                                        ▼
                          Write to transactions.json
                                        │
                                        ▼
                          Show success/failure to user
```

## Project Directory Structure

```
CFH project/
├── backend/
│   ├── app.py                          ◄── Main Flask app
│   ├── __init__.py
│   ├── payment_processors/
│   │   ├── __init__.py
│   │   ├── paypal_processor.py        ◄── PayPal integration
│   │   ├── mpesa_processor.py         ◄── M-Pesa integration
│   │   └── payment_handler.py         ◄── Transaction manager
│   ├── data/
│   │   └── transactions.json          ◄── Transaction records (auto-created)
│   ├── logs/                          ◄── Log files (auto-created)
│   ├── venv/                          ◄── Virtual environment (auto-created)
│   ├── requirements.txt               ◄── Dependencies
│   ├── .env.example                   ◄── Config template
│   ├── .env                           ◄── Your credentials (not in repo)
│   ├── start.sh                       ◄── Quick start script
│   ├── Dockerfile                     ◄── Docker image
│   ├── docker-compose.yml             ◄── Docker Compose config
│   └── README.md                      ◄── Backend documentation
│
├── Website/Templates/
│   └── Payment.html                   ◄── Updated with payment forms
│
├── PAYMENT_SETUP_GUIDE.md             ◄── Setup instructions
├── IMPLEMENTATION_SUMMARY.md          ◄── This summary
└── tools/
```

## API Endpoint Routes

```
┌─ M-Pesa Endpoints
│  ├─ POST  /api/mpesa/initiate          → Start STK Push
│  ├─ POST  /api/mpesa/callback          → Receive callback
│  └─ GET   /api/mpesa/status/{id}       → Check status
│
├─ PayPal Endpoints
│  ├─ POST  /api/paypal/create-order     → Create order
│  ├─ POST  /api/paypal/capture-order    → Capture order
│  └─ GET   /api/paypal/cancel           → Handle cancel
│
├─ Admin Endpoints
│  ├─ GET   /api/payment-methods         → List methods
│  ├─ GET   /api/transactions            → Get history
│  └─ GET   /health                      → Health check
```

## Configuration Files

```
.env (Required - Your Credentials)
├─ FLASK Configuration
│  ├─ FLASK_ENV
│  ├─ FLASK_DEBUG
│  ├─ FLASK_HOST
│  └─ FLASK_PORT
├─ PayPal Configuration
│  ├─ PAYPAL_CLIENT_ID ........... [From PayPal Developer]
│  ├─ PAYPAL_CLIENT_SECRET ....... [From PayPal Developer]
│  ├─ PAYPAL_SANDBOX (True/False)
│  ├─ PAYPAL_RETURN_URL
│  └─ PAYPAL_CANCEL_URL
├─ M-Pesa Configuration
│  ├─ MPESA_CONSUMER_KEY ......... [From Daraja API]
│  ├─ MPESA_CONSUMER_SECRET ...... [From Daraja API]
│  ├─ MPESA_PASSKEY ............. [From Daraja API]
│  ├─ MPESA_SHORTCODE ........... (174379 for test)
│  └─ MPESA_CALLBACK_URL ........ (Your public URL)
└─ Other
   ├─ DATABASE_URL (optional)
   └─ SECRET_KEY
```

## Deployment Architecture

```
Development Environment
├─ Local: python app.py
├─ Port: 5000
└─ Access: http://localhost:5000

Production Environment (3 Options)

Option 1: Gunicorn
├─ gunicorn -w 4 -b 0.0.0.0:5000 app:app
├─ Reverse Proxy: Nginx
├─ SSL: Let's Encrypt
└─ Port: 443 (HTTPS)

Option 2: Docker
├─ docker-compose up -d
├─ Container: Python 3.11
├─ Gunicorn inside
└─ Port: Mapped to 5000

Option 3: Systemd Service
├─ Auto-start on boot
├─ Process management
├─ Logging: journalctl
└─ Monitoring: systemctl status
```

## Transaction Data Flow

```
Payment Completed
       │
       ▼
PaymentHandler.log_transaction()
       │
       ├─ Create transaction object
       │  ├─ id
       │  ├─ payment_method
       │  ├─ amount
       │  ├─ currency
       │  ├─ status
       │  ├─ timestamp
       │  └─ metadata
       │
       ├─ Read transactions.json
       ├─ Append new transaction
       ├─ Write to disk
       │
       └─ Return success
              │
              ▼
        Frontend notification
              │
              ├─ Show success message
              ├─ Redirect to thank you page
              └─ Store in browser localStorage (optional)
```

## Security Layers

```
Frontend Protection
├─ Input validation
├─ Form error handling
└─ Loading states

Backend Protection
├─ Input validation
├─ Phone number format check
├─ Amount range validation
├─ Error handling
├─ Logging for audit
└─ CORS for same-origin

Credential Protection
├─ Environment variables (.env)
├─ .env excluded from git
├─ No hardcoded keys
└─ Secret key management

API Protection
├─ HTTPS in production
├─ Rate limiting (can be added)
├─ Request logging
└─ Error obfuscation
```

---

**This architecture provides:**
- ✅ Separation of concerns (Frontend/Backend)
- ✅ Multiple payment gateways
- ✅ Complete transaction audit trail
- ✅ Production-ready deployment
- ✅ Security best practices
- ✅ Easy maintenance and scaling
