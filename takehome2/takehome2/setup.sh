#!/bin/bash

# Quick Start Script for Library Management System (Linux/macOS)

echo ""
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║  Library Management System - Quick Start                  ║"
echo "║  (Bash Script)                                            ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo ""

echo ""
echo "[1/2] Installing Backend Dependencies..."
echo ""
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install backend dependencies"
    exit 1
fi

echo ""
echo "[2/2] Installing Frontend Dependencies..."
echo ""
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install frontend dependencies"
    exit 1
fi

cd ..

echo ""
echo "═══════════════════════════════════════════════════════════"
echo "Installation Complete!"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "To start the application:"
echo ""
echo "Terminal 1 - Backend:"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 - Frontend:"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Backend: http://localhost:3001"
echo "Frontend: http://localhost:5173"
echo ""
echo "═══════════════════════════════════════════════════════════"
echo ""
