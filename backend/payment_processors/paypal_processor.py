"""
PayPal Payment Processor
Handles PayPal API integration for order creation and capture
"""

import requests
import logging
from typing import Dict, Any
import json

logger = logging.getLogger(__name__)


class PayPalProcessor:
    """PayPal payment processing"""
    
    def __init__(self, client_id: str, client_secret: str, sandbox: bool = True):
        self.client_id = client_id
        self.client_secret = client_secret
        self.sandbox = sandbox
        
        # PayPal API endpoints
        self.base_url = "https://api.sandbox.paypal.com" if sandbox else "https://api.paypal.com"
        self.auth_url = f"{self.base_url}/v1/oauth2/token"
        self.orders_url = f"{self.base_url}/v2/checkout/orders"
        
        self.access_token = None
        self.token_expiry = None
    
    def get_access_token(self) -> str:
        """Get PayPal access token"""
        try:
            response = requests.post(
                self.auth_url,
                auth=(self.client_id, self.client_secret),
                data={'grant_type': 'client_credentials'},
                headers={'Accept': 'application/json'},
                timeout=10
            )
            response.raise_for_status()
            
            data = response.json()
            self.access_token = data['access_token']
            logger.info("PayPal access token obtained successfully")
            return self.access_token
            
        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to get PayPal access token: {str(e)}")
            raise
    
    def create_order(self, amount: str, currency: str = 'USD', 
                    description: str = '', return_url: str = '', 
                    cancel_url: str = '') -> Dict[str, Any]:
        """Create a PayPal order"""
        try:
            if not self.access_token:
                self.get_access_token()
            
            headers = {
                'Content-Type': 'application/json',
                'Authorization': f'Bearer {self.access_token}',
                'Prefer': 'return=representation'
            }
            
            payload = {
                'intent': 'CAPTURE',
                'payer': {
                    'email_address': 'cfhchapel@gmail.com'
                },
                'purchase_units': [
                    {
                        'reference_id': 'CFH_DONATION',
                        'description': description or 'Donation to CFH Chapel',
                        'amount': {
                            'currency_code': currency,
                            'value': str(amount)
                        }
                    }
                ],
                'application_context': {
                    'brand_name': 'CFH Chapel',
                    'locale': 'en-US',
                    'landing_page': 'BILLING',
                    'return_url': return_url,
                    'cancel_url': cancel_url,
                    'user_action': 'PAY_NOW'
                }
            }
            
            response = requests.post(
                self.orders_url,
                headers=headers,
                json=payload,
                timeout=10
            )
            response.raise_for_status()
            
            data = response.json()
            
            # Find approval link
            approval_url = None
            for link in data.get('links', []):
                if link.get('rel') == 'approve':
                    approval_url = link.get('href')
                    break
            
            return {
                'success': True,
                'order_id': data.get('id'),
                'approval_url': approval_url,
                'status': data.get('status'),
                'message': 'Order created successfully'
            }
            
        except requests.exceptions.RequestException as e:
            logger.error(f"PayPal order creation failed: {str(e)}")
            return {
                'success': False,
                'error': f'Order creation failed: {str(e)}'
            }
    
    def capture_order(self, order_id: str) -> Dict[str, Any]:
        """Capture a PayPal order"""
        try:
            if not self.access_token:
                self.get_access_token()
            
            headers = {
                'Content-Type': 'application/json',
                'Authorization': f'Bearer {self.access_token}',
                'Prefer': 'return=representation'
            }
            
            capture_url = f"{self.orders_url}/{order_id}/capture"
            
            response = requests.post(
                capture_url,
                headers=headers,
                json={},
                timeout=10
            )
            response.raise_for_status()
            
            data = response.json()
            
            # Extract payment details
            amount = 0
            payer_email = None
            
            if 'purchase_units' in data and len(data['purchase_units']) > 0:
                unit = data['purchase_units'][0]
                if 'payments' in unit and 'captures' in unit['payments']:
                    capture = unit['payments']['captures'][0]
                    amount = capture.get('amount', {}).get('value', 0)
            
            if 'payer' in data:
                payer_email = data['payer'].get('email_address')
            
            return {
                'success': True,
                'order_id': order_id,
                'transaction_id': data.get('id'),
                'status': data.get('status'),
                'amount': amount,
                'payer_email': payer_email,
                'message': 'Order captured successfully'
            }
            
        except requests.exceptions.RequestException as e:
            logger.error(f"PayPal order capture failed: {str(e)}")
            return {
                'success': False,
                'error': f'Order capture failed: {str(e)}'
            }
    
    def get_order_details(self, order_id: str) -> Dict[str, Any]:
        """Get PayPal order details"""
        try:
            if not self.access_token:
                self.get_access_token()
            
            headers = {
                'Authorization': f'Bearer {self.access_token}'
            }
            
            response = requests.get(
                f"{self.orders_url}/{order_id}",
                headers=headers,
                timeout=10
            )
            response.raise_for_status()
            
            return {
                'success': True,
                'order': response.json()
            }
            
        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to get order details: {str(e)}")
            return {
                'success': False,
                'error': str(e)
            }
