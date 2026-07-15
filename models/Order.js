// Order model - stores placed orders
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: String,
  name: String,
  address: String,
  items: Array, // [{ productId, name, price, quantity }]
  total: Number,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', orderSchema);
