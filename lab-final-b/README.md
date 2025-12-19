# Lab Final B - Orders & Discounts

This module adds order preview, order placement, discounts, customer order history, and admin order lifecycle on top of the existing Express + Mongoose + EJS app. All code lives inside `lab-final-b`.

## Features
- Order preview with cart items, subtotal, optional coupon `SAVE10` (10% off), and grand total.
- Order confirmation saves orders to MongoDB with email, items, total, status (`Placed` -> `Processing` -> `Delivered`).
- Discount middleware applies the coupon before saving.
- Customer order history lookup by email.
- Admin panel to view all orders and advance status stepwise with validation.

## Routes (mounted via lab-final-b)
- GET `/order/preview` — show cart preview, enter email/coupon, confirm order.
- POST `/order/confirm` — save order, apply discount, redirect to success.
- GET `/order/success/:id` — show order summary.
- GET `/my-orders` — form + list orders by email.
- GET `/admin/orders` — list all orders.
- POST `/admin/orders/:id/status` — advance status (Placed -> Processing -> Delivered).

## Files Added
- `models/Order.js` — Order schema/model.
- `middlewares/applyDiscount.js` — coupon handling (`SAVE10`).
- `routes/orders.js` — customer-facing routes.
- `routes/adminOrders.js` — admin routes.
- `views/orderPreview.ejs` — preview page.
- `views/orderSuccess.ejs` — success summary.
- `views/myOrders.ejs` — customer history.
- `views/admin/orders.ejs` — admin orders list/status updates.
- `index.js` — registers all lab-final-b routes.
- `dev-server.js` — optional standalone server for this module.

## Installation & Setup
1) Install deps (from project root):
```bash
npm install
```

2) Configure MongoDB connection in `.env` (project root):
```env
MONGODB_URI=mongodb://localhost:27017/yourdb
```
Ensure MongoDB is running on the specified host/port.

3) Mount lab-final-b routes in the main app (app.js):
```js
const registerLabFinalB = require('./lab-final-b');
registerLabFinalB(app);
```

4) Run (main app):
```bash
node app.js
```
Or run the module-only dev server:
```bash
node lab-final-b/dev-server.js
```

## Usage Notes
- Cart uses localStorage in existing views; order preview reads it client-side and posts normalized items to the server.
- Success page clears the client cart.
- Coupon: enter `SAVE10` on preview to see discount; the server re-applies it for correctness when saving.

## Admin Status Rules
- Allowed transitions: `Placed` -> `Processing` -> `Delivered`.
- Skipping states is rejected with an error message.
