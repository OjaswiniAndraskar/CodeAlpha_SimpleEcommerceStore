# Flower Shop - CodeAlpha Task 1

A very simple full-stack Flower Shop e-commerce website built with:

- HTML, CSS, JavaScript (plain, no frameworks)
- Node.js + Express.js
- MongoDB (via Mongoose)

## Requirements

- Node.js installed
- MongoDB installed and running locally on `mongodb://127.0.0.1:27017`

## Setup

Open the `flower-shop` folder in VS Code and run:

```
npm install
npm start
```

Then open http://localhost:3001 in your browser.

The 8 flower products are added to the database automatically the first time the server runs.

## Pages

- `/` - Home
- `/products` - Products list
- `/product?id=...` - Product details
- `/cart` - Shopping cart
- `/login` - Login
- `/register` - Register
- `/checkout` - Checkout (login required)
- `/success` - Order success

## Folder Structure

```
flower-shop/
  server.js          # main Express server
  package.json
  models/            # Mongoose schemas (Product, User, Order)
  routes/            # API routes (auth, products, cart, orders)
  views/             # HTML pages
  public/
    css/style.css    # all styles
    js/main.js       # shared navbar script
```
