# Carting Assessment

A full‑stack shopping cart application built with **React + Vite** on the frontend and **Node.js / Express / MongoDB / Stripe** on the backend.

It includes authentication, persistent carts, Stripe checkout, and a custom **BuyALL** feature that demonstrates frontend, backend, and UI/UX skills.

---

## 🌐 Tech Stack

- **Frontend**: React 18, Vite, Redux Toolkit, React Router, Tailwind CSS, React Hot Toast  
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT auth, Stripe  
- **Tooling**: ESLint, Nodemon, Concurrently

---

## 📁 Project Structure

```bash
Carting-assessment/
├─ public/                 # Static assets served by Vite
│  ├─ cart.png
│  └─ _redirects
├─ src/                    # Frontend (React + Vite)
│  ├─ app/
│  │  ├─ slices/
│  │  │  ├─ authSlice.js   # Auth state (user, token)
│  │  │  └─ cartSlice.js   # Cart state (items, quantities)
│  │  └─ store.js          # Redux store setup
│  ├─ components/
│  │  ├─ Navbar.jsx        # Top navigation, logout, theme toggle
│  │  ├─ CartItem.jsx      # Single cart item row
│  │  ├─ Hero.jsx, Footer.jsx, Product.jsx, Loader.jsx
│  ├─ pages/
│  │  ├─ Home.jsx
│  │  ├─ Products.jsx
│  │  ├─ ProductDetails.jsx
│  │  ├─ Cart.jsx          # Cart page + BuyALL feature
│  │  ├─ Login.jsx
│  │  ├─ Register.jsx
│  │  ├─ Success.jsx       # Post‑checkout success & cart clear
│  │  └─ Cancel.jsx        # Checkout cancelled screen
│  ├─ helpers/
│  │  └─ getUserFromServer.js
│  ├─ App.jsx              # Routes, layout, global Toaster
│  ├─ main.jsx             # React entry point
│  ├─ App.css / index.css  # Global styles
│  └─ ...
│
├─ server/                 # Backend (Node.js / Express)
│  ├─ index.js             # Express app entry, CORS, routes
│  ├─ config/
│  │  └─ db.js             # MongoDB connection
│  ├─ models/
│  │  └─ user.js           # User schema + embedded cart
│  ├─ controllers/
│  │  ├─ authController.js # Register, login, logout, forgot password
│  │  └─ cartController.js # Cart CRUD + checkout + BuyALL
│  ├─ routes/
│  │  ├─ authRoutes.js
│  │  └─ cartRoutes.js
│  ├─ middlewares/
│  │  └─ verifyToken.js    # JWT auth guard
│  └─ .env                 # Backend environment variables
│
├─ .env                     # Frontend (Vite) env vars (e.g. VITE_SERVER_URL)
├─ package.json             # Root (client) scripts and deps
├─ vite.config.js
├─ tailwind.config.js
└─ Assessment.md            # Feature requirements (e.g. BuyALL)
```

---

## ⚙️ Setup & Installation

### 1. Clone & install root (client) dependencies

```bash
git clone <repo-url>
cd Carting-assessment
npm install
```

### 2. Install backend dependencies

```bash
cd server
npm install
cd ..
```

### 3. Environment variables

**Frontend (`.env` at project root):**

```bash
VITE_SERVER_URL=http://localhost:3000
```

**Backend (`server/.env`):**

```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017/carting
JWT_SECRET=your_jwt_secret
ORIGIN=http://localhost:5173
STRIPE_KEY=your_stripe_secret_key
EMAIL_HOST=smtp.yourprovider.com
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
FRONTEND_URL=http://localhost:5173
```

_(Use your real connection strings and secrets in local `.env` files – do not commit them.)_

### 4. Run the app

From the project root:

```bash
npm run dev
```

This runs:

- Vite dev server on `http://localhost:5173`
- Express API server (with Nodemon) on `http://localhost:3000`

---

## 🛒 Core Features

- **Authentication**
  - Register, login, and logout
  - JWT‑based auth with HTTP‑only cookies
- **Persistent Cart**
  - Cart stored in the `user` document in MongoDB
  - Redux state synced from the server on app load
- **Product Browsing**
  - List and view product details
  - Add products to cart with quantity adjustments
- **Stripe Checkout**
  - Secure redirect to Stripe Checkout
  - On success, cart is cleared and user sees a confirmation screen

---

## 🧾 BuyALL Feature

The **BuyALL** feature lets users quickly purchase **all** items currently in their cart with an extra confirmation step.

### Frontend behavior

- A **BuyALL** button appears on the `Cart` page when the cart has items.
- On click, a **confirmation modal** opens:
  - Shows total number of items and total price
  - Actions:
    - **Yes** – confirms and sends a BuyALL request to the backend
    - **No** – cancels and closes the modal without changing the cart
- Loading states and error toasts are shown for a smooth UX.

### Backend behavior

- `POST /api/cart/buyAll`
  - Protected by `verifyToken` middleware
  - Reads the authenticated user’s cart directly from MongoDB
  - Validates that:
    - The user exists
    - The cart is not empty
  - Creates a Stripe Checkout session based on the stored cart items
  - Responds with `{ success: true, url: <stripe_session_url> }`
- On successful payment, Stripe redirects back to `/success`, which:
  - Calls `GET /api/cart/clear`
  - Refreshes the user (and Redux store) from the backend

---

## 🧪 Useful Scripts

From the project root:

```bash
# Run frontend + backend together (dev)
npm run dev

# Frontend only
npm run dev:client

# Backend only (from /server)
cd server && npm run dev
```

---

## 🧹 Code Quality

- Clean, modular controllers and routes on the backend
- Redux Toolkit slices for predictable state management
- Reusable UI components and consistent Tailwind styling
- ESLint configured for React best practices
