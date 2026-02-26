# MERN Expense Tracker – Step-by-Step Plan

A simple plan for building an Expense Tracker with **M**ongoDB, **E**xpress, **R**eact, and **N**ode.js.

---

## Features (What You’ll Build)

| Feature | Description |
|--------|-------------|
| **Add income** | Add a positive amount with a description |
| **Add expense** | Add a negative amount with a description |
| **List transactions** | Show all transactions (income & expenses) |
| **Total balance** | Show current balance (income − expenses) |
| **Delete** | Remove a transaction |

---

## Folder Structure

```
Expense-Tracker/
├── backend/                 # Node.js + Express API
│   ├── package.json
│   ├── .env                 # MongoDB URI, PORT (create this, don't commit secrets)
│   ├── server.js            # Entry point, starts Express
│   ├── models/
│   │   └── Transaction.js   # Mongoose schema (amount, text, type, date)
│   ├── routes/
│   │   └── transactions.js  # GET all, POST one, DELETE one
│   └── package-lock.json
│
├── frontend/                # React app (Create React App or Vite)
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js
│   │   ├── App.js
│   │   ├── components/
│   │   │   ├── Balance.js       # Shows total balance
│   │   │   ├── IncomeExpense.js # Shows income vs expense summary
│   │   │   ├── TransactionList.js
│   │   │   └── AddTransaction.js
│   │   └── context/
│   │       └── GlobalState.js   # Optional: shared state
│   └── package-lock.json
│
├── PLAN.md                  # This file
└── README.md
```

---

## Step-by-Step Plan

### Phase 1: Setup (Backend)

1. **Create backend folder and init**
   - `mkdir backend && cd backend`
   - `npm init -y`
   - Install: `npm install express mongoose dotenv cors`

2. **Create `.env`**
   - Add: `PORT=5000`, `MONGO_URI=mongodb://localhost:27017/expense-tracker` (or MongoDB Atlas URI).

3. **Create `server.js`**
   - Use `express()`, `cors()`, `express.json()`.
   - Connect to MongoDB with `mongoose.connect(process.env.MONGO_URI)`.
   - Mount routes: `app.use('/api/transactions', transactionRoutes)`.
   - Listen on `process.env.PORT`.

4. **Create `models/Transaction.js`**
   - Fields: `text` (String), `amount` (Number), `type` (e.g. `'income'` | `'expense'`) or use positive/negative amount only, `createdAt` (Date, default `Date.now`).

5. **Create `routes/transactions.js`**
   - `GET /` → return all transactions (sorted by date).
   - `POST /` → create one transaction (body: `text`, `amount`).
   - `DELETE /:id` → delete one transaction by `_id`.

6. **Test backend**
   - Run: `node server.js` (or `nodemon server.js`).
   - Use Postman or Thunder Client: GET/POST/DELETE to `http://localhost:5000/api/transactions`.

---

### Phase 2: Setup (Frontend)

7. **Create React app**
   - From project root: `npx create-react-app frontend` (or `npm create vite@latest frontend -- --template react`).
   - `cd frontend` then `npm install axios` (for API calls).

8. **Create components**
   - **Balance.js** – Fetch or receive total (sum of all `amount`), display in one line.
   - **IncomeExpense.js** – Compute total income (amounts > 0), total expenses (amounts < 0), show two boxes.
   - **TransactionList.js** – List each transaction; each row has text, amount (green/red), delete button.
   - **AddTransaction.js** – Form: text input, amount input, “Add” button; on submit call `POST /api/transactions` and refresh list.

9. **Wire up in `App.js`**
   - State: `transactions` array.
   - On load: `GET /api/transactions` and set state.
   - Pass `transactions` and setter (or refresh function) to list and add form.
   - Render: Balance, IncomeExpense, TransactionList, AddTransaction.

10. **Connect to backend**
    - In frontend, use `http://localhost:5000` for API (e.g. `axios.get('http://localhost:5000/api/transactions')`).
    - Backend must have `cors()` enabled so React (e.g. port 3000) can call it.

---

### Phase 3: Polish

11. **Delete**
    - In TransactionList, each item has a delete button that calls `DELETE /api/transactions/:id`, then refresh the list (or remove from state).

12. **Total balance**
    - Balance = sum of all `transaction.amount`. Show it in Balance.js.

13. **Styling**
    - Add simple CSS or a minimal UI library (e.g. a few classes or Bootstrap) so it’s clear what’s income vs expense and the layout is readable.

---

## First Steps (Do This First)

1. **Install Node.js**  
   Make sure Node (and npm) is installed: `node -v`, `npm -v`.

2. **Create project folder**  
   You already have `Expense-Tracker`. Open it in your editor.

3. **Backend first**
   - Create `backend` folder.
   - Run `npm init -y` inside `backend`.
   - Run:  
     `npm install express mongoose dotenv cors`
   - Create `backend/.env` with:
     - `PORT=5000`
     - `MONGO_URI=mongodb://localhost:27017/expense-tracker`
   - If you use **MongoDB Atlas**: create a free cluster, get connection string, put it in `MONGO_URI` (replace `<password>` with your DB user password).

4. **Create `backend/server.js`**
   - Minimal server: connect to DB, use `cors()` and `express.json()`, add a test route like `app.get('/api/test', (req, res) => res.json({ ok: true }))`, then `app.listen(PORT)`.
   - Run: `node server.js` and open `http://localhost:5000/api/test` in browser → should see `{"ok":true}`.

5. **Add the Transaction model and routes**
   - Create `models/Transaction.js` (schema).
   - Create `routes/transactions.js` (GET all, POST one, DELETE one).
   - In `server.js`, require and use: `app.use('/api/transactions', transactionRoutes)`.

6. **Test with Postman/Thunder Client**
   - POST a transaction, GET all, DELETE one. Once this works, move to React.

7. **Create React app**
   - From `Expense-Tracker`: `npx create-react-app frontend`.
   - Build the 4 components and connect them to `http://localhost:5000/api/transactions`.

---

## Tech Summary

| Part | Tech |
|------|------|
| Database | MongoDB (local or Atlas) |
| Backend | Node.js, Express, Mongoose |
| Frontend | React |
| API | REST: GET/POST/DELETE on `/api/transactions` |

---

## Quick Command Reference

```bash
# Backend
cd backend
npm init -y
npm install express mongoose dotenv cors
node server.js

# Frontend (from project root)
npx create-react-app frontend
cd frontend
npm install axios
npm start
```

Keep backend running on port 5000 and frontend on 3000 while developing. Follow the phases in order; once backend works, the frontend is mostly wiring and UI.
