# Online Bank Mini System

A simple banking web app built with **React + Vite**, **Node.js + Express**, and **MongoDB**.

## Features
- Create bank accounts with KYC status
- Deposit & withdraw money
- Transfer money between accounts (KYC + balance validation)
- View all accounts with live balances

## Tech Stack
- **Frontend**: React (Vite)
- **Backend**: Node.js, Express
- **Database**: MongoDB (Mongoose)

## Setup

### Backend
```bash
cd server
npm install
# make sure MongoDB is running locally
npm run dev
```

Server runs on `http://localhost:5000`

### Frontend
```bash
cd client
npm install
npm run dev
```

App runs on `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/accounts | List all accounts |
| POST | /api/accounts | Create account |
| POST | /api/accounts/:id/deposit | Deposit money |
| POST | /api/accounts/:id/withdraw | Withdraw money |
| POST | /api/transfer | Transfer money |

## Validations
- Holder name must be at least 2 characters
- Amount must be positive
- Withdrawal: balance must be sufficient
- Transfer: sender must be KYC verified + have enough balance
- Self-transfer is blocked
