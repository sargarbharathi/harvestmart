# 🌾 HarvestMart

A full-featured fruits & vegetables marketplace built with React.

## 🚀 How to Run

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Start the app
```bash
npm start
```

Open http://localhost:3000 in your browser.

---

## 👤 Demo Accounts

| Role   | Email               | Password |
|--------|---------------------|----------|
| Farmer | rajan@farm.com      | farm123  |
| Buyer  | meera@buyer.com     | buy123   |

---

## 📁 Project Structure

```
src/
├── App.js                    ← Main router & state
├── index.js                  ← React entry point
├── data/
│   └── data.js               ← Emoji maps, demo users
├── styles/
│   ├── theme.js              ← Colors, shared styles
│   └── GlobalStyles.js       ← CSS animations
├── components/
│   ├── Navbar.js
│   ├── Toast.js
│   ├── Modal.js
│   ├── Badge.js
│   ├── Icons.js
│   ├── EmojiPicker.js
│   └── ProductCard.js
└── pages/
    ├── WelcomePage.js
    ├── RolePage.js
    ├── AuthPage.js
    ├── FarmerDashboard.js
    ├── BuyerStore.js
    ├── ProductDetail.js
    ├── CartPage.js
    ├── BillingPage.js
    ├── PaymentPage.js
    └── ThanksPage.js
```

## ✨ Features
- Welcome page with animated floating emojis
- Role selection: Farmer or Buyer
- Sign In / Sign Up with demo credentials
- **Farmer:** Add, edit, delete products with emoji picker
- **Buyer:** Browse fruits & vegetables added by farmers only
- Product detail page with quantity selector
- Shopping cart with delivery calculation
- Billing form with address details
- Payment: Google Pay, Cash on Delivery, Card, Net Banking, Paytm
- Thank You page with confetti animation
