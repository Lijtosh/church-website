#!/bin/bash

# CFH Chapel Payment System - Quick Start Script
# This script sets up and starts the payment backend

echo "=========================================="
echo "CFH Chapel Payment System - Setup & Start"
echo "=========================================="
echo ""

BACKEND_DIR="/home/monteli/Desktop/CFH project/backend"

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.7 or later."
    exit 1
fi

echo "✓ Python 3 found"

# Navigate to backend directory
cd "$BACKEND_DIR" || exit 1
echo "✓ Changed to backend directory"

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo ""
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo "✓ Virtual environment created"
fi

# Activate virtual environment
echo ""
echo "Activating virtual environment..."
source venv/bin/activate
echo "✓ Virtual environment activated"

# Install requirements
echo ""
echo "Installing dependencies..."
pip install -r requirements.txt --quiet
echo "✓ Dependencies installed"

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo ""
    echo "⚠️  .env file not found!"
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo ""
    echo "❌ Please edit .env with your actual credentials:"
    echo "   - PAYPAL_CLIENT_ID"
    echo "   - PAYPAL_CLIENT_SECRET"
    echo "   - MPESA_CONSUMER_KEY"
    echo "   - MPESA_CONSUMER_SECRET"
    echo "   - MPESA_PASSKEY"
    echo "   - MPESA_CALLBACK_URL"
    echo ""
    echo "After updating, run this script again."
    exit 1
fi

echo "✓ .env configuration found"

# Create necessary directories
mkdir -p data logs
echo "✓ Created data and logs directories"

echo ""
echo "=========================================="
echo "Starting CFH Chapel Payment Backend..."
echo "=========================================="
echo ""
echo "The server will start on: http://localhost:5000"
echo "Press Ctrl+C to stop the server"
echo ""

python3 app.py
