"""
M-Pesa Payment Processor
Handles M-Pesa Daraja API integration for STK Push and callbacks
"""

import requests
import logging
from typing import Dict, Any
from datetime import datetime
import base64
import hashlib
import json

logger = logging.getLogger(__name__)


class MPesaProcessor:
    """M-Pesa payment processing using Daraja API"""
    
    def __init__(self, consumer_key: str, consumer_secret: str, passkey: str,
        shortcode: str, callback_url: str):
        self.consumer_key = consumer_key
        self.consumer_secret = consumer_secret
        self.passkey = passkey
        self.shortcode = shortcode
        self.callback_url = callback_url
        
        # M-Pesa API endpoints
        self.auth_url = "https://sandbox.safaricom.co.ke/oauth/v1/generate"
        self.stk_push_url = "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest"
        self.query_url = "https://sandbox.safaricom.co.ke/mpesa/stkpushquery/v1/query"
        
        self.access_token = None
    
    def get_access_token(self) -> str:
        """Get M-Pesa access token"""
        try:
            auth = (self.consumer_key, self.consumer_secret)
            params = {'grant_type': 'client_credentials'}
            
            response = requests.get(
                self.auth_url,
                params=params,
                auth=auth,
                timeout=10
            )
            response.raise_for_status()
            
            data = response.json()
            self.access_token = data.get('access_token')
            logger.info("M-Pesa access token obtained successfully")
            return self.access_token
            
        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to get M-Pesa access token: {str(e)}")
            raise
    
    def get_password(self, timestamp: str) -> str:
        """Generate M-Pesa password for authentication"""
        data_to_encode = f"{self.shortcode}{self.passkey}{timestamp}"
        encoded = base64.b64encode(data_to_encode.encode()).decode()
        return encoded
    
    def initiate_stk_push(self, phone_number: str, amount: int,
                        account_reference: str = 'CFH_DONATION',
                        transaction_description: str = 'Donation to CFH Chapel') -> Dict[str, Any]:
        """Initiate an M-Pesa STK Push (prompt user to enter PIN)"""
        try:
            if not self.access_token:
                self.get_access_token()
            
            # Generate timestamp
            timestamp = datetime.now().strftime('%Y%m%d%H%M%S')
            password = self.get_password(timestamp)
            
            headers = {
                'Content-Type': 'application/json',
                'Authorization': f'Bearer {self.access_token}'
            }
            
            payload = {
                'BusinessShortCode': self.shortcode,
                'Password': password,
                'Timestamp': timestamp,
                'TransactionType': 'CustomerPayBillOnline',
                'Amount': amount,
                'PartyA': phone_number,
                'PartyB': self.shortcode,
                'PhoneNumber': phone_number,
                'CallBackURL': self.callback_url,
                'AccountReference': account_reference,
                'TransactionDesc': transaction_description
            }
            
            response = requests.post(
                self.stk_push_url,
                headers=headers,
                json=payload,
                timeout=10
            )
            response.raise_for_status()
            
            data = response.json()
            
            if data.get('ResponseCode') == '0':
                return {
                    'success': True,
                    'checkout_request_id': data.get('CheckoutRequestID'),
                    'response_code': data.get('ResponseCode'),
                    'response_message': data.get('ResponseDescription'),
                    'message': 'STK Push initiated successfully. Check your phone for prompt.'
                }
            else:
                return {
                    'success': False,
                    'error': data.get('ResponseDescription', 'STK Push failed')
                }
            
        except requests.exceptions.RequestException as e:
            logger.error(f"M-Pesa STK Push failed: {str(e)}")
            return {
                'success': False,
                'error': f'STK Push initiation failed: {str(e)}'
            }
    
    def handle_callback(self, callback_data: Dict[str, Any]) -> Dict[str, Any]:
        """Process M-Pesa callback response"""
        try:
            body = callback_data.get('Body', {})
            stk_callback = body.get('stkCallback', {})
            
            result_code = stk_callback.get('ResultCode')
            result_desc = stk_callback.get('ResultDesc')
            
            if result_code == 0:
                # Payment successful
                callback_metadata = stk_callback.get('CallbackMetadata', {})
                item_list = callback_metadata.get('Item', [])
                
                transaction_data = {
                    'success': True,
                    'result_code': result_code,
                    'result_desc': result_desc,
                    'merchant_request_id': stk_callback.get('MerchantRequestID'),
                    'checkout_request_id': stk_callback.get('CheckoutRequestID'),
                    'transaction_date': None,
                    'transaction_id': None,
                    'amount': None,
                    'phone_number': None
                }
                
                # Extract callback metadata
                for item in item_list:
                    name = item.get('Name')
                    value = item.get('Value')
                    
                    if name == 'Amount':
                        transaction_data['amount'] = value
                    elif name == 'MpesaReceiptNumber':
                        transaction_data['transaction_id'] = value
                    elif name == 'TransactionDate':
                        transaction_data['transaction_date'] = value
                    elif name == 'PhoneNumber':
                        transaction_data['phone_number'] = value
                
                logger.info(f"M-Pesa payment successful: {transaction_data['transaction_id']}")
                return transaction_data
            else:
                logger.warning(f"M-Pesa payment failed: {result_desc}")
                return {
                    'success': False,
                    'result_code': result_code,
                    'result_desc': result_desc,
                    'error': result_desc
                }
            
        except Exception as e:
            logger.error(f"Error processing M-Pesa callback: {str(e)}")
            return {
                'success': False,
                'error': f'Callback processing failed: {str(e)}'
            }
    
    def check_transaction_status(self, checkout_request_id: str) -> Dict[str, Any]:
        """Check the status of an M-Pesa transaction"""
        try:
            if not self.access_token:
                self.get_access_token()
            
            timestamp = datetime.now().strftime('%Y%m%d%H%M%S')
            password = self.get_password(timestamp)
            
            headers = {
                'Content-Type': 'application/json',
                'Authorization': f'Bearer {self.access_token}'
            }
            
            payload = {
                'BusinessShortCode': self.shortcode,
                'Password': password,
                'Timestamp': timestamp,
                'CheckoutRequestID': checkout_request_id
            }
            
            response = requests.post(
                self.query_url,
                headers=headers,
                json=payload,
                timeout=10
            )
            response.raise_for_status()
            
            data = response.json()
            
            return {
                'success': True,
                'response_code': data.get('ResponseCode'),
                'response_desc': data.get('ResponseDescription'),
                'result_code': data.get('ResultCode'),
                'result_desc': data.get('ResultDesc'),
                'data': data
            }
            
        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to check transaction status: {str(e)}")
            return {
                'success': False,
                'error': str(e)
            }
    
    def validate_phone_number(self, phone_number: str) -> bool:
        """Validate Kenyan phone number format"""
        # Accept formats: 254712345678 or 0712345678 or +254712345678
        if phone_number.startswith('+254'):
            phone_number = phone_number[1:]
        elif phone_number.startswith('0'):
            phone_number = '254' + phone_number[1:]
        
        return phone_number.startswith('254') and len(phone_number) == 12 and phone_number.isdigit()
