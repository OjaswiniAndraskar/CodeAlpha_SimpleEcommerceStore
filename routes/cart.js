// Cart routes: cart is stored in the session (simple)
const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// Get cart items
router.get('/', (req, res) => {
  res.json(req.session.cart || []);
});

// Add item to cart
router.post('/add', async (req, res) => {
  const { productId } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  if (!req.session.cart) req.session.cart = [];

  const existing = req.session.cart.find((i) => i.productId === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    req.session.cart.push({
      productId: product._id.toString(),
      name: product.name,
      price: product.price,
      quantity: 1,
    });
  }
  res.json({ success: true, cart: req.session.cart });
});

// Remove item from cart
router.post('/remove', (req, res) => {
  const { productId } = req.body;
  req.session.cart = (req.session.cart || []).filter((i) => i.productId !== productId);
  res.json({ success: true, cart: req.session.cart });
});

// Clear cart
router.post('/clear', (req, res) => {
  req.session.cart = [];
  res.json({ success: true });
});

module.exports = router;
