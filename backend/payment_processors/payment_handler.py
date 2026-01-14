"""
Payment Handler
Manages payment operations and transaction logging
"""

import logging
from datetime import datetime
from typing import Dict, Any, List
import json
import os

logger = logging.getLogger(__name__)


class PaymentHandler:
    """Manages overall payment operations"""
    
    def __init__(self, paypal_processor, mpesa_processor):
        self.paypal = paypal_processor
        self.mpesa = mpesa_processor
        self.transactions_file = 'data/transactions.json'
        self.ensure_data_directory()
    
    def ensure_data_directory(self):
        """Create data directory if it doesn't exist"""
        os.makedirs('data', exist_ok=True)
        if not os.path.exists(self.transactions_file):
            with open(self.transactions_file, 'w') as f:
                json.dump([], f)
    
    def log_transaction(self, payment_method: str, order_id: str, amount: float,
                       status: str, **kwargs) -> Dict[str, Any]:
        """Log a transaction to file"""
        try:
            transaction = {
                'id': order_id,
                'payment_method': payment_method,
                'amount': float(amount),
                'currency': kwargs.get('currency', 'KES' if payment_method == 'MPesa' else 'USD'),
                'status': status,
                'timestamp': datetime.now().isoformat(),
                'payer_email': kwargs.get('payer_email'),
                'phone_number': kwargs.get('phone_number'),
                'metadata': {
                    key: value for key, value in kwargs.items()
                    if key not in ['payer_email', 'phone_number', 'currency']
                }
            }
            
            # Read existing transactions
            with open(self.transactions_file, 'r') as f:
                transactions = json.load(f)
            
            # Add new transaction
            transactions.append(transaction)
            
            # Write back
            with open(self.transactions_file, 'w') as f:
                json.dump(transactions, f, indent=2)
            
            logger.info(f"Transaction logged: {order_id}")
            return {'success': True, 'transaction': transaction}
            
        except Exception as e:
            logger.error(f"Failed to log transaction: {str(e)}")
            return {'success': False, 'error': str(e)}
    
    def get_recent_transactions(self, limit: int = 50, status: str = None) -> List[Dict[str, Any]]:
        """Get recent transactions"""
        try:
            with open(self.transactions_file, 'r') as f:
                transactions = json.load(f)
            
            # Filter by status if provided
            if status:
                transactions = [t for t in transactions if t.get('status') == status]
            
            # Sort by timestamp (newest first) and return limit
            transactions.sort(
                key=lambda x: x.get('timestamp', ''),
                reverse=True
            )
            
            return transactions[:limit]
            
        except Exception as e:
            logger.error(f"Failed to fetch transactions: {str(e)}")
            return []
    
    def get_transaction_stats(self) -> Dict[str, Any]:
        """Get transaction statistics"""
        try:
            with open(self.transactions_file, 'r') as f:
                transactions = json.load(f)
            
            total_transactions = len(transactions)
            completed = sum(1 for t in transactions if t.get('status') == 'completed')
            failed = sum(1 for t in transactions if t.get('status') == 'failed')
            
            total_amount = sum(t.get('amount', 0) for t in transactions if t.get('status') == 'completed')
            
            by_method = {}
            for t in transactions:
                method = t.get('payment_method', 'Unknown')
                if method not in by_method:
                    by_method[method] = {'count': 0, 'amount': 0}
                if t.get('status') == 'completed':
                    by_method[method]['count'] += 1
                    by_method[method]['amount'] += t.get('amount', 0)
            
            return {
                'total_transactions': total_transactions,
                'completed': completed,
                'failed': failed,
                'total_amount': total_amount,
                'by_payment_method': by_method,
                'timestamp': datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Failed to get transaction stats: {str(e)}")
            return {}
    
    def validate_amount(self, amount: float, payment_method: str) -> Dict[str, Any]:
        """Validate payment amount based on payment method"""
        try:
            amount_float = float(amount)
            
            if amount_float <= 0:
                return {'valid': False, 'error': 'Amount must be greater than 0'}
            
            if payment_method == 'MPesa':
                if amount_float < 1:
                    return {'valid': False, 'error': 'Minimum M-Pesa amount is KES 1'}
                if amount_float > 150000:
                    return {'valid': False, 'error': 'Maximum M-Pesa amount is KES 150,000'}
            
            elif payment_method == 'PayPal':
                if amount_float < 0.01:
                    return {'valid': False, 'error': 'Minimum PayPal amount is $0.01'}
            
            return {'valid': True}
            
        except ValueError:
            return {'valid': False, 'error': 'Invalid amount format'}
