const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

// View all orders
router.get('/admin/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.render('../lab-final-b/views/admin/orders', {
      orders,
      message: null,
      error: null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).render('../lab-final-b/views/admin/orders', {
      orders: [],
      message: null,
      error: 'Error loading orders',
    });
  }
});

// Update order status with validation (Placed -> Processing -> Delivered)
router.post('/admin/orders/:id/status', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).render('../lab-final-b/views/admin/orders', {
        orders: [],
        message: null,
        error: 'Order not found',
      });
    }

    const current = order.status;
    const next = (req.body.status || '').trim();

    const isValid =
      (current === 'Placed' && next === 'Processing') ||
      (current === 'Processing' && next === 'Delivered');

    if (!isValid) {
      const orders = await Order.find().sort({ createdAt: -1 });
      return res.status(400).render('../lab-final-b/views/admin/orders', {
        orders,
        message: null,
        error: `Invalid transition: ${current} -> ${next}`,
      });
    }

    order.status = next;
    await order.save();

    const orders = await Order.find().sort({ createdAt: -1 });
    res.render('../lab-final-b/views/admin/orders', {
      orders,
      message: 'Status updated',
      error: null,
    });
  } catch (error) {
    console.error(error);
    const orders = await Order.find().sort({ createdAt: -1 }).catch(() => []);
    res.status(500).render('../lab-final-b/views/admin/orders', {
      orders,
      message: null,
      error: 'Error updating order',
    });
  }
});

module.exports = router;
