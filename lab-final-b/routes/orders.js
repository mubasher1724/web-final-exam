const express = require('express');
const Order = require('../models/Order');
const applyDiscount = require('../middlewares/applyDiscount');

const router = express.Router();

function parseItems(raw) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }
  return [];
}

// GET /order/preview
router.get('/order/preview', (req, res) => {
  // View uses client-side cart (localStorage) to render items and totals,
  // then submits normalized items to POST /order/confirm.
  res.render('../lab-final-b/views/orderPreview', {});
});

// POST /order/confirm
router.post(
  '/order/confirm',
  (req, res, next) => {
    const items = parseItems(req.body.items);
    req.cartItems = items;
    req.cartTotal = items.reduce(
      (sum, i) => sum + (Number(i.price) || 0) * (Number(i.quantity) || 0),
      0
    );
    next();
  },
  applyDiscount,
  async (req, res) => {
    try {
      const email = (req.body.email || '').trim();
      if (!email) {
        return res.status(400).render('../lab-final-b/views/orderSuccess', {
          error: 'Email is required',
          order: null,
        });
      }

      const items = (req.cartItems || []).map((it) => ({
        productId: it.productId || null,
        name: it.name,
        price: Number(it.price),
        quantity: Number(it.quantity),
      }));

      const totalAmount = req.discount?.couponCode
        ? req.discount.discountedTotal
        : req.cartTotal;

      const order = new Order({
        items,
        totalAmount,
        email,
        status: 'Placed',
      });

      await order.save();

      // Redirect to success page with summary
      res.redirect(`/order/success/${order._id.toString()}`);
    } catch (error) {
      console.error(error);
      res.status(500).render('../lab-final-b/views/orderSuccess', {
        error: 'Failed to place order',
        order: null,
      });
    }
  }
);

// GET /order/success/:id
router.get('/order/success/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).render('../lab-final-b/views/orderSuccess', {
        error: 'Order not found',
        order: null,
      });
    }
    res.render('../lab-final-b/views/orderSuccess', { error: null, order });
  } catch (error) {
    console.error(error);
    res.status(500).render('../lab-final-b/views/orderSuccess', {
      error: 'Error loading order',
      order: null,
    });
  }
});

// GET /my-orders
router.get('/my-orders', async (req, res) => {
  const email = (req.query.email || '').trim();
  if (!email) {
    return res.render('../lab-final-b/views/myOrders', { orders: null, email: '' });
  }
  try {
    const orders = await Order.find({ email }).sort({ createdAt: -1 });
    res.render('../lab-final-b/views/myOrders', { orders, email });
  } catch (error) {
    console.error(error);
    res.status(500).render('../lab-final-b/views/myOrders', {
      orders: [],
      email,
      error: 'Error fetching orders',
    });
  }
});

module.exports = router;
