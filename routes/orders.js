// Orders routes: place an order (checkout)
const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

// Place a new order
router.post('/place', async (req, res) => {
  try {
    if (!req.session.user) {
      return res.status(401).json({ error: 'Please login first' });
    }
    const cart = req.session.cart || [];
    if (cart.length === 0) return res.status(400).json({ error: 'Cart is empty' });

    const { name, address } = req.body;
    if (!name || !address) return res.status(400).json({ error: 'Name and address required' });

    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = await Order.create({
      userId: req.session.user.id,
      name,
      address,
      items: cart,
      total,
    });

    // Clear the cart after ordering
    req.session.cart = [];

    res.json({ success: true, orderId: order._id });
  } catch (err) {
    res.status(500).json({ error: 'Could not place order' });
  }
});

module.exports = router;
