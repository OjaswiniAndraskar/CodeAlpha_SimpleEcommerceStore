// Simple Flower Shop - CodeAlpha Task 1
// Main server file using Node.js + Express + MongoDB

const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

// Import models
const Product = require('./models/Product');

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');

const app = express();
const PORT = 3001;

// Connect to MongoDB (make sure MongoDB is running locally)
mongoose
  .connect('mongodb://127.0.0.1:27017/flowershop')
  .then(() => {
    console.log('Connected to MongoDB');
    seedProducts(); // add flowers to DB if empty
  })
  .catch((err) => console.log('MongoDB connection error:', err));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session for login and cart
app.use(
  session({
    secret: 'flowershop-secret-key',
    resave: false,
    saveUninitialized: true,
  })
);

// Make user info available to all HTML pages (via a small helper route)
app.get('/api/me', (req, res) => {
  res.json({ user: req.session.user || null, cartCount: (req.session.cart || []).reduce((a, b) => a + b.quantity, 0) });
});

// Serve HTML pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'home.html')));
app.get('/products', (req, res) => res.sendFile(path.join(__dirname, 'views', 'products.html')));
app.get('/product', (req, res) => res.sendFile(path.join(__dirname, 'views', 'product.html')));
app.get('/cart', (req, res) => res.sendFile(path.join(__dirname, 'views', 'cart.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'views', 'login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'views', 'register.html')));
app.get('/checkout', (req, res) => res.sendFile(path.join(__dirname, 'views', 'checkout.html')));
app.get('/success', (req, res) => res.sendFile(path.join(__dirname, 'views', 'success.html')));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Seed the 8 flower products if the database is empty
async function seedProducts() {
  const count = await Product.countDocuments();
  if (count > 0) return;

  const flowers = [
    {
        name: 'Rose Bouquet',
        price: 25,
        description: 'A lovely bouquet of fresh red roses.',
        image: '/images/rosebouquet.png'
    },

    {
        name: 'Tulip Bouquet',
        price: 20,
        description: 'Colorful tulips arranged in a beautiful bouquet.',
        image: '/images/Tulipbouquet.png'
    },
    
    {
        name: 'Sunflower Bouquet',
        price: 22,
        description: 'Bright and cheerful sunflowers.',
        image: '/images/Sunflowerbouquet.png'
    }, 

    {
        name: 'Lily Bouquet',
        price: 28,
        description: 'Elegant white lilies for any occasion.',
        image: '/images/Lilybouquet.png'
    },

    {
        name: 'Orchid Bouquet',
        price: 35,
        description: 'Exotic orchids to impress your loved one.',
        image: '/images/Orchidbouquet.png'
    },

    {
        name: 'Daisy Bouquet',
        price: 18,
        description: 'Simple and pretty daisies.',
        image: '/images/Daisybouquet.png'
    },

    {
        name: 'Lavender Bouquet',
        price: 24,
        description: 'Fragrant lavender bunch.',
        image: '/images/Lavenderbouquet.png'
    },

    {
        name: 'Mixed Flower Bouquet',
        price: 30,
        description: 'A mix of seasonal fresh flowers.',
        image: '/images/MixedFlowerBouquet.png'
    }
];


  await Product.insertMany(flowers);
  console.log('Seeded 8 flower products');
}

app.listen(PORT, () => {
  console.log(`Flower shop running at http://localhost:${PORT}`);
});
