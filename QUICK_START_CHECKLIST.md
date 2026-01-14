# 🚀 Quick Start Checklist

Complete this checklist to get your payment system up and running!

## Phase 1: Prerequisites ✓

- [ ] Python 3.7+ installed (`python3 --version`)
- [ ] pip installed (`pip --version`)
- [ ] Git configured (optional but recommended)
- [ ] Text editor/IDE ready
- [ ] Access to: 
  - [ ] PayPal Developer account
  - [ ] M-Pesa Daraja API access

## Phase 2: Clone/Access Files ✓

- [ ] Have access to `/home/monteli/Desktop/CFH project/` directory
- [ ] Can read/write to the backend folder
- [ ] Payment.html is updated with new forms
- [ ] Documentation files are in place

## Phase 3: Setup Backend ⬜

### 3.1 Install Dependencies
```bash
cd "/home/monteli/Desktop/CFH project/backend"
pip install -r requirements.txt
```
- [ ] Requirements installed successfully
- [ ] No dependency conflicts

### 3.2 Create Environment File
```bash
cp .env.example .env
```
- [ ] .env file created
- [ ] .env file is in .gitignore (if using git)

### 3.3 Get PayPal Credentials
1. Go to https://developer.paypal.com
2. Sign in or create account
3. Navigate to Apps & Credentials
4. Create a new Sandbox app
5. Copy your credentials:
   ```
   PAYPAL_CLIENT_ID = _______________
   PAYPAL_CLIENT_SECRET = _______________
   ```
- [ ] PayPal account created
- [ ] Sandbox app created
- [ ] Client ID copied
- [ ] Client Secret copied

### 3.4 Get M-Pesa Credentials
1. Go to https://developer.safaricom.co.ke
2. Sign in or register
3. Create a new application
4. Request Lipa na M-Pesa Online credentials
5. Copy your credentials:
   ```
   MPESA_CONSUMER_KEY = _______________
   MPESA_CONSUMER_SECRET = _______________
   MPESA_PASSKEY = _______________
   ```
- [ ] Safaricom account created
- [ ] App created in Daraja
- [ ] Consumer Key obtained
- [ ] Consumer Secret obtained
- [ ] Passkey obtained
- [ ] Test shortcode noted (174379)

### 3.5 Configure .env File
Edit `.env` with your credentials:

```bash
nano .env  # or use your editor
```

Fill in:
```
PAYPAL_CLIENT_ID=[your_client_id]
PAYPAL_CLIENT_SECRET=[your_client_secret]
MPESA_CONSUMER_KEY=[your_consumer_key]
MPESA_CONSUMER_SECRET=[your_consumer_secret]
MPESA_PASSKEY=[your_passkey]
MPESA_SHORTCODE=174379
MPESA_CALLBACK_URL=http://localhost:5000/api/mpesa/callback
```

- [ ] PAYPAL_CLIENT_ID filled
- [ ] PAYPAL_CLIENT_SECRET filled
- [ ] MPESA_CONSUMER_KEY filled
- [ ] MPESA_CONSUMER_SECRET filled
- [ ] MPESA_PASSKEY filled
- [ ] Callback URL configured
- [ ] File saved

## Phase 4: Test Backend ⬜

### 4.1 Start Server
```bash
cd "/home/monteli/Desktop/CFH project/backend"
python app.py
```
- [ ] Server starts without errors
- [ ] "Running on http://0.0.0.0:5000" message shown
- [ ] No port conflicts

### 4.2 Test Health Endpoint
Open browser and go to: `http://localhost:5000/health`
- [ ] Response shows: `{"status":"healthy",...}`
- [ ] No errors in console

### 4.3 Test Payment Methods Endpoint
Go to: `http://localhost:5000/api/payment-methods`
- [ ] Response shows PayPal and M-Pesa options
- [ ] JSON is properly formatted

### 4.4 Test M-Pesa (Optional)
```bash
curl -X POST http://localhost:5000/api/mpesa/initiate \
  -H "Content-Type: application/json" \
  -d '{"phone_number":"254712345678","amount":"100"}'
```
- [ ] Response is successful or shows validation error
- [ ] No server crashes

### 4.5 Test PayPal (Optional)
```bash
curl -X POST http://localhost:5000/api/paypal/create-order \
  -H "Content-Type: application/json" \
  -d '{"amount":"50.00","currency":"USD"}'
```
- [ ] Response contains order_id and approval_url
- [ ] No server crashes

## Phase 5: Test Frontend ⬜

### 5.1 Open Payment.html
Open in browser: `Website/Templates/Payment.html`
- [ ] Page loads without errors
- [ ] Payment forms are visible
- [ ] M-Pesa and PayPal sections displayed

### 5.2 Test M-Pesa Form
1. Enter phone: `254712345678`
2. Enter amount: `100`
3. Click "Give Now"
   - [ ] Form validates input
   - [ ] Loading spinner appears
   - [ ] Success or error message shown
   - [ ] Check browser console for errors

### 5.3 Test PayPal Form
1. Enter amount: `50.00`
2. Enter description: `Test donation`
3. Click "Give Now"
   - [ ] Form validates input
   - [ ] Loading spinner appears
   - [ ] Should redirect to PayPal (or show error)
   - [ ] Check browser console for errors

## Phase 6: Production Preparation ⬜

### 6.1 Update URLs for Production
In `.env`:
```
MPESA_CALLBACK_URL=https://yourdomain.com/api/mpesa/callback
PAYPAL_RETURN_URL=https://yourdomain.com/api/paypal/return
PAYPAL_CANCEL_URL=https://yourdomain.com/api/paypal/cancel
```
- [ ] Domain/URL configured
- [ ] URLs are HTTPS
- [ ] Callback URLs point to production server

### 6.2 Update Frontend URLs
In `Payment.html`, update:
```javascript
const API_BASE_URL = 'https://yourdomain.com/api';
```
- [ ] API_BASE_URL set to production endpoint
- [ ] Uses HTTPS

### 6.3 Update PayPal Settings
1. Switch to Production mode in .env:
   ```
   PAYPAL_SANDBOX=False
   ```
2. Get Production credentials
3. Update in .env
   - [ ] PAYPAL_SANDBOX=False
   - [ ] PAYPAL_CLIENT_ID (production)
   - [ ] PAYPAL_CLIENT_SECRET (production)

### 6.4 Update M-Pesa Settings
1. Register real M-Pesa business account
2. Get production credentials
3. Update in .env:
   ```
   MPESA_SHORTCODE=[your_business_shortcode]
   MPESA_CONSUMER_KEY=[production_key]
   MPESA_CONSUMER_SECRET=[production_secret]
   MPESA_PASSKEY=[production_passkey]
   ```
   - [ ] Real business shortcode configured
   - [ ] Production credentials in place
   - [ ] Callback URL is production domain

### 6.5 Security Review
- [ ] .env is in .gitignore
- [ ] .env is NOT in git repository
- [ ] No credentials in code comments
- [ ] HTTPS certificate obtained
- [ ] Firewall configured
- [ ] Backup strategy in place

## Phase 7: Deployment ⬜

Choose your deployment method:

### Option A: Direct Python
```bash
cd /home/monteli/Desktop/CFH\ project/backend
python app.py
```
- [ ] Can start and stop manually
- [ ] Good for testing

### Option B: Gunicorn (Recommended)
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```
- [ ] Gunicorn installed
- [ ] Multiple workers configured
- [ ] Runs without errors

### Option C: Docker
```bash
docker-compose up -d
```
- [ ] Docker installed
- [ ] Docker Compose installed
- [ ] Container builds successfully
- [ ] Service runs

### Option D: Systemd (Linux)
- [ ] Service file created
- [ ] Service enables automatically
- [ ] Logs are accessible
- [ ] Restarts on failure

## Phase 8: Monitoring ⬜

- [ ] Check logs regularly:
  ```bash
  tail -f logs/app.log
  ```
- [ ] Monitor transaction file:
  ```bash
  cat data/transactions.json
  ```
- [ ] Set up alerts for errors
- [ ] Review transactions weekly
- [ ] Backup transaction data regularly

## Phase 9: Documentation ⬜

- [ ] Read PAYMENT_SETUP_GUIDE.md
- [ ] Read ARCHITECTURE.md
- [ ] Read backend/README.md
- [ ] Share documentation with team
- [ ] Create internal wiki (optional)
- [ ] Document custom configurations

## Phase 10: Post-Launch ⬜

- [ ] Test with real payments (small amounts)
- [ ] Verify transaction logging
- [ ] Check email notifications (if setup)
- [ ] Monitor API response times
- [ ] Collect user feedback
- [ ] Plan updates/improvements

---

## Quick Reference

### Essential Commands
```bash
# Start backend
cd /home/monteli/Desktop/CFH\ project/backend
python app.py

# Using quick start script
./start.sh

# Install dependencies
pip install -r requirements.txt

# Test endpoint
curl http://localhost:5000/health

# Check logs
tail -f logs/app.log

# View transactions
cat data/transactions.json | python -m json.tool
```

### File Locations
- **Backend**: `/home/monteli/Desktop/CFH project/backend/`
- **Frontend**: `/home/monteli/Desktop/CFH project/Website/Templates/Payment.html`
- **Setup Guide**: `/home/monteli/Desktop/CFH project/PAYMENT_SETUP_GUIDE.md`
- **Architecture**: `/home/monteli/Desktop/CFH project/ARCHITECTURE.md`
- **Configuration**: `/home/monteli/Desktop/CFH project/backend/.env`
- **Transactions**: `/home/monteli/Desktop/CFH project/backend/data/transactions.json`
- **Logs**: `/home/monteli/Desktop/CFH project/backend/logs/`

### Common Issues
- **Port 5000 in use**: `lsof -i :5000` then `kill -9 <PID>`
- **Python not found**: Install Python 3.7+
- **Dependencies fail**: `pip install --upgrade pip` then reinstall
- **API not responding**: Check `.env` file has all credentials
- **CORS errors**: Check frontend API_BASE_URL matches backend URL

---

## Support

If you get stuck:
1. Check the [PAYMENT_SETUP_GUIDE.md](./PAYMENT_SETUP_GUIDE.md)
2. Review [ARCHITECTURE.md](./ARCHITECTURE.md)
3. Check backend [README.md](./backend/README.md)
4. Review logs in `backend/logs/`
5. Test API endpoints with curl
6. Contact development team

---

**Status**: Ready to configure and test! 🎉

---

*Last Updated: 11 January 2026*
