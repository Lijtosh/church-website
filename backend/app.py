"""
CFH Chapel Payment Processing Backend
Flask application for handling PayPal and M-Pesa payments
"""

from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from flask_dotenv import dotenv_values
import os
from datetime import datetime
import logging

# Import payment processors
from payment_processors.paypal_processor import PayPalProcessor
from payment_processors.mpesa_processor import MPesaProcessor
from payment_processors.payment_handler import PaymentHandler

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Create Flask app
app = Flask(__name__)
CORS(app)

# Load environment variables
config = dotenv_values(".env")
app.config.update(config)

# Initialize payment processors
paypal_processor = PayPalProcessor(
    client_id=app.config.get('PAYPAL_CLIENT_ID'),
    client_secret=app.config.get('PAYPAL_CLIENT_SECRET'),
    sandbox=app.config.get('PAYPAL_SANDBOX', True)
)

mpesa_processor = MPesaProcessor(
    consumer_key=app.config.get('MPESA_CONSUMER_KEY'),
    consumer_secret=app.config.get('MPESA_CONSUMER_SECRET'),
    passkey=app.config.get('MPESA_PASSKEY'),
    shortcode=app.config.get('MPESA_SHORTCODE'),
    callback_url=app.config.get('MPESA_CALLBACK_URL')
)

payment_handler = PaymentHandler(paypal_processor, mpesa_processor)

# ==================== PAYPAL ENDPOINTS ====================

@app.route('/api/paypal/create-order', methods=['POST'])
def create_paypal_order():
    """Create a PayPal order"""
    try:
        data = request.get_json()
        amount = data.get('amount')
        description = data.get('description', 'Donation to CFH Chapel')
        currency = data.get('currency', 'USD')
        
        if not amount or float(amount) <= 0:
            return jsonify({'success': False, 'error': 'Invalid amount'}), 400
        
        order_result = paypal_processor.create_order(
            amount=amount,
            currency=currency,
            description=description,
            return_url=app.config.get('PAYPAL_RETURN_URL'),
            cancel_url=app.config.get('PAYPAL_CANCEL_URL')
        )
        
        if order_result['success']:
            return jsonify(order_result), 200
        else:
            return jsonify(order_result), 400
            
    except Exception as e:
        logger.error(f"PayPal order creation error: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/paypal/capture-order', methods=['POST'])
def capture_paypal_order():
    """Capture a PayPal order after approval"""
    try:
        data = request.get_json()
        order_id = data.get('orderID')
        
        if not order_id:
            return jsonify({'success': False, 'error': 'Order ID required'}), 400
        
        capture_result = paypal_processor.capture_order(order_id)
        
        if capture_result['success']:
            # Log the transaction
            payment_handler.log_transaction(
                payment_method='PayPal',
                order_id=order_id,
                amount=float(capture_result.get('amount', 0)),
                status='completed',
                payer_email=capture_result.get('payer_email')
            )
            return jsonify(capture_result), 200
        else:
            return jsonify(capture_result), 400
            
    except Exception as e:
        logger.error(f"PayPal order capture error: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/paypal/cancel', methods=['GET'])
def paypal_cancel():
    """Handle PayPal payment cancellation"""
    return jsonify({
        'success': False,
        'message': 'Payment cancelled by user',
        'timestamp': datetime.now().isoformat()
    }), 200


# ==================== M-PESA ENDPOINTS ====================

@app.route('/api/mpesa/initiate', methods=['POST'])
def initiate_mpesa():
    """Initiate an M-Pesa STK Push"""
    try:
        data = request.get_json()
        phone_number = data.get('phone_number')
        amount = data.get('amount')
        
        if not phone_number or not amount:
            return jsonify({'success': False, 'error': 'Phone number and amount required'}), 400
        
        # Validate phone number format (Kenya)
        if not phone_number.startswith('254') or len(phone_number) != 12:
            return jsonify({
                'success': False, 
                'error': 'Invalid phone number. Use format: 254712345678'
            }), 400
        
        if float(amount) <= 0:
            return jsonify({'success': False, 'error': 'Invalid amount'}), 400
        
        result = mpesa_processor.initiate_stk_push(
            phone_number=phone_number,
            amount=int(float(amount)),
            account_reference='CFH_DONATION',
            transaction_description='Donation to CFH Chapel'
        )
        
        if result['success']:
            return jsonify(result), 200
        else:
            return jsonify(result), 400
            
    except Exception as e:
        logger.error(f"M-Pesa initiation error: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/mpesa/callback', methods=['POST'])
def mpesa_callback():
    """Handle M-Pesa payment callback"""
    try:
        data = request.get_json()
        logger.info(f"M-Pesa callback received: {data}")
        
        result = mpesa_processor.handle_callback(data)
        
        if result['success']:
            payment_handler.log_transaction(
                payment_method='MPesa',
                order_id=result.get('transaction_id'),
                amount=result.get('amount'),
                status='completed',
                phone_number=result.get('phone_number')
            )
        
        return jsonify({'success': True, 'message': 'Callback processed'}), 200
        
    except Exception as e:
        logger.error(f"M-Pesa callback error: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/api/mpesa/status/<transaction_id>', methods=['GET'])
def mpesa_status(transaction_id):
    """Check M-Pesa transaction status"""
    try:
        status_result = mpesa_processor.check_transaction_status(transaction_id)
        return jsonify(status_result), 200
        
    except Exception as e:
        logger.error(f"M-Pesa status check error: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


# ==================== GENERAL ENDPOINTS ====================

@app.route('/api/payment-methods', methods=['GET'])
def get_payment_methods():
    """Get available payment methods"""
    return jsonify({
        'success': True,
        'methods': [
            {
                'id': 'paypal',
                'name': 'PayPal',
                'description': 'Secure international payments',
                'currencies': ['USD', 'EUR', 'GBP']
            },
            {
                'id': 'mpesa',
                'name': 'M-Pesa',
                'description': 'Mobile money for Kenya',
                'currencies': ['KES'],
                'minAmount': 1,
                'maxAmount': 150000
            }
        ]
    }), 200


@app.route('/api/transactions', methods=['GET'])
def get_transactions():
    """Get donation history (admin only)"""
    try:
        # TODO: Add authentication/authorization
        transactions = payment_handler.get_recent_transactions(limit=50)
        return jsonify({
            'success': True,
            'transactions': transactions
        }), 200
    except Exception as e:
        logger.error(f"Error fetching transactions: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat()
    }), 200


# ==================== ERROR HANDLERS ====================

@app.errorhandler(404)
def not_found(error):
    return jsonify({'success': False, 'error': 'Endpoint not found'}), 404


@app.errorhandler(500)
def server_error(error):
    logger.error(f"Server error: {str(error)}")
    return jsonify({'success': False, 'error': 'Internal server error'}), 500


if __name__ == '__main__':
    # Create logs directory if it doesn't exist
    os.makedirs('logs', exist_ok=True)
    
    # Run the app
    debug_mode = app.config.get('DEBUG', False)
    app.run(
        host=app.config.get('FLASK_HOST', '0.0.0.0'),
        port=int(app.config.get('FLASK_PORT', 5000)),
        debug=debug_mode
    )
