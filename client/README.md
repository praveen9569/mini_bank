# Online Bank - Frontend

This is the frontend part of my online banking mini project. I built it using React and Vite.

## What it does

- Create a new bank account
- Deposit and withdraw money
- Transfer money between accounts
- View all accounts with balance and KYC status

## How to run locally

First make sure the backend server is running, then:

```bash
npm install
npm run dev
```

It will start on `http://localhost:5173`

## Folder structure

```
src/
  components/
    CreateAccount.jsx
    Deposit.jsx
    Withdraw.jsx
    Transfer.jsx
    AccountList.jsx
  App.jsx
  api.js        <- all API calls are here
  index.css
```

## Environment variable

Create a `.env` file in the client folder:

```
VITE_API_URL=http://localhost:5000/api
```

For production (Vercel), set this to your Render backend URL.

## Tech used

- React
- Vite
- Vanilla CSS
